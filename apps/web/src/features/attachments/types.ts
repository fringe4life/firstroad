import type { Ref } from "react";
import type { ResourceType } from "@/features/memberships/types";
import type { Id, List, Maybe } from "@/types";
import type { IsOwner } from "../auth/types";
import type { OrganisationId } from "../organisation/types";
import type { CreateAttachmentAction } from "./actions/create-attachment";
import type { DeleteAttachmentAction } from "./actions/delete-attachment";

export type Mime = `${string}/${string}`;
export interface OwnerId {
  ownerId: string;
}

export interface AttachmentRecord extends Id {
  contentType: string;
  name: string;
}

export interface AttachmentWithUrl extends AttachmentRecord {
  downloadUrl: Maybe<string>;
}

export interface UIAttachment extends AttachmentWithUrl {}

export type OwnerKind = Lowercase<ResourceType>;

/**
 * Attachment mutation payloads
 *
 * These payloads are intentionally attachment-centric. They provide enough
 * information for clients (for example the comment list) to update local state
 * without requiring full ticket/comment models.
 */
export interface AttachmentCreatedPayload {
  created: UIAttachment[];
  item: VerifiableItem;
}

export interface AttachmentDeletedPayload {
  deletedAttachmentId: string;
  item: VerifiableItem;
}

export interface AttachmentCreateResult {
  created?: UIAttachment[];
  item?: VerifiableItem;
  message: string;
}

export interface AttachmentDeleteResult {
  deletedAttachmentId?: string;
  item?: VerifiableItem;
  message: string;
}

export interface AttachmentsProps extends IsOwner, OwnerId {
  attachments: List<UIAttachment>;
  createAttachmentAction: CreateAttachmentAction;
  deleteAttachmentAction: DeleteAttachmentAction;
  onClientAttachmentCreated?: (payload: AttachmentCreatedPayload) => void;
  onClientAttachmentDeleted?: (payload: AttachmentDeletedPayload) => void;
}

interface VerifiableItemBase extends IsOwner, OrganisationId, OwnerId {
  ownerLabel: OwnerKind;
  resourceType: ResourceType;
}

interface VerifiableTicket extends VerifiableItemBase {
  commentId?: never;
  ownerLabel: "ticket";
  resourceType: "TICKET";
  slug: string;
}

interface VerifiableComment extends VerifiableItemBase {
  commentId: string;
  ownerLabel: "comment";
  resourceType: "COMMENT";
  slug?: never;
}

export type VerifiableItem = VerifiableTicket | VerifiableComment;

export type AttachmentKind = "image" | "document" | "other";

export interface ImageAttachmentPreview {
  file: File;
  id: string;
  kind: "image";
  objectUrl: string;
}

export interface PdfAttachmentPreview {
  file: File;
  id: string;
  kind: "pdf";
}

export interface OtherAttachmentPreview {
  file: File;
  id: string;
  kind: "other";
}

export type AttachmentPreview =
  | ImageAttachmentPreview
  | PdfAttachmentPreview
  | OtherAttachmentPreview;

export interface AttachmentPreviewProps {
  onRemove: (id: string) => void;
  preview: AttachmentPreview;
}

export interface AttachmentItemProps extends IsOwner, OwnerId {
  attachment: UIAttachment;
  deleteAttachmentAction: DeleteAttachmentAction;
  onClientAttachmentDeleted?: (payload: AttachmentDeletedPayload) => void;
}

export interface AttachmentListProps extends IsOwner, OwnerId {
  attachments: List<UIAttachment>;
  deleteAttachmentAction: DeleteAttachmentAction;
  onClientAttachmentDeleted?: (payload: AttachmentDeletedPayload) => void;
}

export interface AttachmentCreateFormProps extends OwnerId {
  createAttachmentAction: CreateAttachmentAction;
  onClientAttachmentCreated?: (payload: AttachmentCreatedPayload) => void;
  onSuccess?: () => void;
}

export interface AttachmentInputWithPreviewsRef {
  reset: () => void;
}

export interface AttachmentInputWithPreviewsProps {
  disabled?: boolean;
  fileInputId?: string;
  label?: string;
  name?: string;
  onPreviewsChange?: (count: number) => void;
  ref?: Ref<AttachmentInputWithPreviewsRef | null>;
}
