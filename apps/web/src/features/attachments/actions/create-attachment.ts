"use server";

import { refresh } from "next/cache";
import { returnServerError } from "next-safe-action";
import { minLength, object, pipe, string } from "valibot";
import type { User } from "@/features/auth/types";
import type { ResourceType } from "@/features/memberships/types";
import { formData } from "@/lib/form-data";
import { authedAction } from "@/lib/safe-action";
import {
  invalidateAttachmentsForComment,
  invalidateTicketAndAttachments,
} from "@/utils/invalidate-cache";
import { filesSchema } from "../schemas";
import type { AttachmentCreateResult } from "../types";
import { createAttachmentsForOwner } from "../utils/attachment-dal";
import { filesWithContentType } from "../utils/files-with-content-type";
import { getVerifiableItem } from "../utils/get-verifiable-item";
import { presignAttachments } from "../utils/presign-attachments";
import { toOwnerKind } from "../utils/to-owner-kind";

const createAttachmentSchema = object({
  files: filesSchema,
  ownerId: pipe(string(), minLength(1, "Owner id is required")),
});

interface SaveAttachmentsInput {
  files: File[];
  ownerId: string;
  refreshAfter: boolean;
  resourceType: ResourceType;
  user: User;
}

type VerifiableItem = NonNullable<
  Awaited<ReturnType<typeof getVerifiableItem>>
>;

const invalidateSavedAttachments = (
  item: VerifiableItem,
  ownerId: string,
): void => {
  switch (item.resourceType) {
    case "TICKET":
      invalidateTicketAndAttachments(item.slug, ownerId);
      return;
    case "COMMENT":
      invalidateAttachmentsForComment(item.commentId);
      return;
    default:
      returnServerError("Invalid resource type");
  }
};

const attachmentCreateResult = (
  item: VerifiableItem,
  ownerId: string,
  ownerKind: ReturnType<typeof toOwnerKind>,
  createdRecords: Awaited<ReturnType<typeof createAttachmentsForOwner>>,
  refreshAfter: boolean,
): AttachmentCreateResult => {
  const message = "Attachment(s) uploaded";
  if (refreshAfter) {
    refresh();
    return { message };
  }
  const records = createdRecords ?? [];
  if (records.length === 0) {
    return { message };
  }
  return {
    created:
      presignAttachments(item.organizationId, ownerKind, ownerId, records) ??
      [],
    item,
    message,
  };
};

const saveAttachments = async ({
  files,
  ownerId,
  refreshAfter,
  resourceType,
  user,
}: SaveAttachmentsInput): Promise<AttachmentCreateResult> => {
  const item = await getVerifiableItem(resourceType, ownerId, user);
  if (!item) {
    returnServerError(`${resourceType} not found`);
  }
  if (!item.isOwner) {
    returnServerError(`Only the ${item.ownerLabel} owner can add attachments`);
  }

  const ownerKind = toOwnerKind(resourceType);
  const createdRecords = await createAttachmentsForOwner({
    files: filesWithContentType(files),
    organizationId: item.organizationId,
    ownerId,
    ownerKind,
  });
  invalidateSavedAttachments(item, ownerId);
  return attachmentCreateResult(
    item,
    ownerId,
    ownerKind,
    createdRecords,
    refreshAfter,
  );
};

const createCommentAttachment = authedAction()
  .inputSchema(formData(createAttachmentSchema))
  .stateAction(async ({ parsedInput, ctx }) =>
    saveAttachments({
      files: parsedInput.files,
      ownerId: parsedInput.ownerId,
      refreshAfter: false,
      resourceType: "COMMENT",
      user: ctx.user,
    }),
  );

const createTicketAttachment = authedAction()
  .inputSchema(formData(createAttachmentSchema))
  .stateAction(async ({ parsedInput, ctx }) =>
    saveAttachments({
      files: parsedInput.files,
      ownerId: parsedInput.ownerId,
      refreshAfter: true,
      resourceType: "TICKET",
      user: ctx.user,
    }),
  );

type CreateAttachmentAction =
  | typeof createCommentAttachment
  | typeof createTicketAttachment;

export {
  type CreateAttachmentAction,
  createCommentAttachment,
  createTicketAttachment,
};
