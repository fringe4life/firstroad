import type { CommentListPayload } from "../types";

type CommentRow = CommentListPayload;

const mergeEditedComment = (
  item: CommentRow,
  comment: CommentListPayload,
): CommentRow => ({
  ...item,
  ...comment,
  attachments: comment.attachments ?? item.attachments,
  canDelete: item.canDelete,
  canUpdate: item.canUpdate,
});

const mergeCommittedComment = (
  list: CommentRow[],
  comment: CommentListPayload,
  editId: string | undefined,
): CommentRow[] => {
  if (editId) {
    return list.map((item) =>
      item.id === editId ? mergeEditedComment(item, comment) : item,
    );
  }

  const existing = list.find((item) => item.id === comment.id);
  if (!existing) {
    return [comment, ...list];
  }

  return list.map((item) =>
    item.id === comment.id ? mergeEditedComment(item, comment) : item,
  );
};

export type { CommentRow };
export { mergeCommittedComment };
