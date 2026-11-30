"use server";

import { refresh } from "next/cache";
import { returnServerError } from "next-safe-action";
import type { User } from "@/features/auth/types";
import type { ResourceType } from "@/features/memberships/types";
import { formData } from "@/lib/form-data";
import { authedAction } from "@/lib/safe-action";
import {
  invalidateAttachmentsForComment,
  invalidateTicketAndAttachments,
} from "@/utils/invalidate-cache";
import { deleteAttachmentInputSchema } from "../schemas";
import type { AttachmentDeleteResult } from "../types";
import { deleteAttachmentForOwner } from "../utils/attachment-dal";
import { getVerifiableItem } from "../utils/get-verifiable-item";
import { toOwnerKind } from "../utils/to-owner-kind";

interface RemoveAttachmentInput {
  attachmentId: string;
  ownerId: string;
  refreshAfter: boolean;
  resourceType: ResourceType;
  user: User;
}

const removeAttachment = async ({
  attachmentId,
  ownerId,
  refreshAfter,
  resourceType,
  user,
}: RemoveAttachmentInput): Promise<AttachmentDeleteResult> => {
  const item = await getVerifiableItem(resourceType, ownerId, user);
  if (!item) {
    const label = resourceType === "TICKET" ? "Ticket" : "Comment";
    returnServerError(`${label} not found`);
  }
  if (!item.isOwner) {
    returnServerError(
      `Only the ${item.ownerLabel} owner can delete attachments`,
    );
  }

  const ownerKind = toOwnerKind(resourceType);
  await deleteAttachmentForOwner({
    attachmentId,
    organizationId: item.organizationId,
    ownerId,
    ownerKind,
  });

  switch (item.resourceType) {
    case "TICKET":
      invalidateTicketAndAttachments(item.slug, ownerId);
      break;
    case "COMMENT":
      invalidateAttachmentsForComment(item.commentId);
      break;
    default:
      break;
  }

  const message = "Attachment deleted";

  if (refreshAfter) {
    refresh();
    return { message };
  }

  return {
    deletedAttachmentId: attachmentId,
    item,
    message,
  };
};

const deleteCommentAttachment = authedAction()
  .inputSchema(formData(deleteAttachmentInputSchema))
  .stateAction(async ({ parsedInput, ctx }) =>
    removeAttachment({
      attachmentId: parsedInput.attachmentId,
      ownerId: parsedInput.ownerId,
      refreshAfter: false,
      resourceType: "COMMENT",
      user: ctx.user,
    }),
  );

const deleteTicketAttachment = authedAction()
  .inputSchema(formData(deleteAttachmentInputSchema))
  .stateAction(async ({ parsedInput, ctx }) =>
    removeAttachment({
      attachmentId: parsedInput.attachmentId,
      ownerId: parsedInput.ownerId,
      refreshAfter: true,
      resourceType: "TICKET",
      user: ctx.user,
    }),
  );

type DeleteAttachmentAction =
  | typeof deleteCommentAttachment
  | typeof deleteTicketAttachment;

export {
  type DeleteAttachmentAction,
  deleteCommentAttachment,
  deleteTicketAttachment,
};
