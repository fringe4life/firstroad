"use server";

import { returnServerError } from "next-safe-action";
import {
  maxLength,
  minLength,
  object,
  optional,
  pipe,
  string,
  transform,
} from "valibot";
import { optionalFilesSchema } from "@/features/attachments/schemas";
import { createAttachmentsForOwner } from "@/features/attachments/utils/attachment-dal";
import { filesWithContentType } from "@/features/attachments/utils/files-with-content-type";
import { presignAttachments } from "@/features/attachments/utils/presign-attachments";
import { itemWithPermissions } from "@/features/auth/dto/item-with-permissions";
import type { User } from "@/features/auth/types";
import type { CommentListPayload } from "@/features/comment/types";
import { toCommentListPayload } from "@/features/comment/utils/to-comment-list-payload";
import { getMemberPermission } from "@/features/memberships/queries/get-member-permission";
import { findTicket } from "@/features/ticket/queries/find-ticket";
import type { VerifyTicket } from "@/features/ticket/types";
import { formData } from "@/lib/form-data";
import { authedAction } from "@/lib/safe-action";
import {
  invalidateAttachmentsForComment,
  invalidateCommentsForTicket,
} from "@/utils/invalidate-cache";
import { createComment, updateComment } from "../dal/comment-crud";
import { findComment } from "../queries/find-comment";

const COMMENT_MAX_LENGTH = 1024;
const COMMENT_MIN_LENGTH = 1;

const optionalCommentId = pipe(
  optional(string(), ""),
  transform((value: string) => (value.length === 0 ? undefined : value)),
);

const upsertCommentSchema = object({
  commentId: optionalCommentId,
  content: pipe(
    string(),
    minLength(COMMENT_MIN_LENGTH, "Comment cannot be empty"),
    maxLength(COMMENT_MAX_LENGTH, "Comment is too long"),
  ),
  files: optional(optionalFilesSchema),
  ticketId: pipe(string(), minLength(COMMENT_MIN_LENGTH)),
});

const assertCanUpsert = async (
  user: User,
  ticket: VerifyTicket,
  commentId: string | undefined,
): Promise<void> => {
  if (!commentId) {
    const permission = await getMemberPermission(
      user.id,
      ticket.organizationId,
      "COMMENT",
    );
    if (!permission?.canCreate) {
      returnServerError("You do not have permission to create comments");
    }
    return;
  }

  const commentWithOwnership = await itemWithPermissions(
    findComment(commentId),
    user,
    "COMMENT",
  );
  if (!commentWithOwnership?.isOwner) {
    returnServerError("Comment not found");
  }
  if (!commentWithOwnership.canUpdate) {
    returnServerError("You do not have permission to update this comment");
  }
};

const saveComment = (
  commentId: string | undefined,
  content: string,
  ticketId: string,
  userId: string,
) =>
  commentId
    ? updateComment({
        data: { content },
        id: commentId,
        includeUser: true,
      })
    : createComment({
        data: {
          content,
          ticketId,
          userId,
        },
        includeUser: true,
      });

const commentAttachments = async (
  ticket: VerifyTicket,
  commentId: string,
  files: Parameters<typeof filesWithContentType>[0] | undefined,
): Promise<CommentListPayload["attachments"]> => {
  if (!files || files.length === 0) {
    return;
  }
  const createdAttachments = await createAttachmentsForOwner({
    files: filesWithContentType(files),
    organizationId: ticket.organizationId,
    ownerId: commentId,
    ownerKind: "comment",
  });
  invalidateAttachmentsForComment(commentId);
  return (
    presignAttachments(
      ticket.organizationId,
      "comment",
      commentId,
      createdAttachments ?? [],
    ) ?? undefined
  );
};

const asIsoString = (value: Date | string): string =>
  typeof value === "string" ? value : value.toISOString();

const savedCommentPayload = (
  saved: {
    content: string;
    createdAt: Date | string;
    id: string;
    updatedAt: Date | string;
    user: CommentListPayload["user"];
    userId: string;
  },
  attachments: CommentListPayload["attachments"],
) =>
  toCommentListPayload({
    content: saved.content,
    createdAt: asIsoString(saved.createdAt),
    id: saved.id,
    updatedAt: asIsoString(saved.updatedAt),
    user: saved.user,
    userId: saved.userId,
    ...(attachments && attachments.length > 0 ? { attachments } : {}),
  });

const upsertComment = authedAction()
  .inputSchema(formData(upsertCommentSchema))
  .stateAction(async ({ parsedInput, ctx }) => {
    const { commentId, content, files, ticketId } = parsedInput;
    const { user } = ctx;
    const ticket = await findTicket(ticketId);
    if (!ticket) {
      returnServerError("Ticket not found");
    }

    await assertCanUpsert(user, ticket, commentId);
    const saved = await saveComment(commentId, content, ticketId, user.id);
    const attachments = await commentAttachments(ticket, saved.id, files);
    const comment = savedCommentPayload(saved, attachments);
    const message = commentId
      ? "Comment updated successfully"
      : "Comment created successfully";

    invalidateCommentsForTicket(ticket.slug);

    return { comment, message };
  });

export { upsertComment };
