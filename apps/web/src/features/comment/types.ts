import type {
  CommentModel,
  CommentWithUserName,
} from "@firstroad/db/client-types";
import type {
  AttachmentCreatedPayload,
  AttachmentDeletedPayload,
  UIAttachment,
} from "@/features/attachments/types";
import type { Id, List, Maybe } from "@/types";
import type { UserVerifiable } from "../auth/types";
import type { ResourcePermission } from "../memberships/types";
import type { OrganisationId } from "../organisation/types";
import type { PaginatedResult } from "../pagination/types";

export interface VerifyComment
  extends UserVerifiable,
    Id,
    OrganisationId,
    Pick<CommentModel, "ticketId"> {}

type CommentModelWithUserInfo = CommentWithUserName;

// Comment type with required user info (for actions / UI)
export type CommentWithUserInfo = CommentModelWithUserInfo & {
  isDeleting?: boolean;
  attachments?: UIAttachment[];
};

/**
 * Minimal comment shape sent from server to Comments client (RSC boundary).
 * Only fields CommentItem / list merge actually read. Thread ticketId lives on CommentsProps.
 */
export type CommentListPayload = Pick<
  Omit<CommentWithUserInfo, "ticket">,
  | "id"
  | "content"
  | "createdAt"
  | "updatedAt"
  | "userId"
  | "user"
  | "attachments"
> &
  Partial<Pick<ResourcePermission, "canUpdate" | "canDelete">>;

export interface Time {
  createdAt: string;
  updatedAt: string;
}

export interface EditingState {
  commentId: Exclude<Maybe<string>, null>;
  content: Exclude<Maybe<string>, null>;
}

export interface CommentState {
  list: NonNullable<PaginatedResult<CommentListPayload>["list"]>;
  metadata: PaginatedResult<CommentListPayload>["metadata"];
}

interface CommentContentProps {
  comment: Pick<CommentWithUserInfo, "id" | "content">;
}

interface CommentEditHandler {
  onEdit: (commentId: string, content: string) => void;
}

interface CommentDeleteHandler {
  onBeginDelete: (commentId: string) => void;
  onCommitDelete: (commentId: string) => void;
}

export interface CommentDeleteButtonProps extends CommentDeleteHandler {
  id: string;
}

export interface CommentOwnerButtonsProps
  extends CommentContentProps,
    CommentEditHandler,
    CommentDeleteHandler,
    Partial<Pick<ResourcePermission, "canDelete" | "canUpdate">> {
  onClientAttachmentCreated?: (payload: AttachmentCreatedPayload) => void;
}

export interface CommentEditButtonProps
  extends CommentContentProps,
    CommentEditHandler {}

export interface CommentItemProps
  extends CommentEditHandler,
    CommentDeleteHandler {
  comment: CommentListPayload;
  onAttachmentCreated: (payload: AttachmentCreatedPayload) => void;
  onAttachmentDeleted: (payload: AttachmentDeletedPayload) => void;
  userId?: string;
}

export interface CommentsProps
  extends Partial<Omit<ResourcePermission, "canUpdate" | "canDelete">>,
    Omit<PaginatedResult<CommentWithUserInfo>, "list"> {
  /** Initial list from server (minimal payload at RSC boundary). */
  list?: List<CommentListPayload>;
  loadMoreOrganizationId?: string;
  loadMoreUserId?: string;
  ticketId: string;
  ticketSlug: string;
  userId?: string;
  userName?: string;
}
