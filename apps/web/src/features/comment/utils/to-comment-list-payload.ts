import type { CommentListPayload } from "../types";

const toCommentListPayload = (
  comment: CommentListPayload,
): CommentListPayload => ({
  attachments: comment.attachments,
  canDelete: comment.canDelete,
  canUpdate: comment.canUpdate,
  content: comment.content,
  createdAt: comment.createdAt,
  id: comment.id,
  updatedAt: comment.updatedAt,
  user: comment.user,
  userId: comment.userId,
});

export { toCommentListPayload };
