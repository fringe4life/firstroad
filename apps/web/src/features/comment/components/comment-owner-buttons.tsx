import { VStack } from "@astryxdesign/core/VStack";
import { AddCommentAttachmentButton } from "@/features/comment/components/add-comment-attachment-button";
import { CommentDeleteButton } from "@/features/comment/components/comment-delete-button";
import { CommentEditButton } from "@/features/comment/components/comment-edit-button";
import type { CommentOwnerButtonsProps } from "@/features/comment/types";

const CommentOwnerButtons = ({
  comment,
  onEdit,
  onBeginDelete,
  onCommitDelete,
  onClientAttachmentCreated,
  canUpdate = false,
  canDelete = false,
}: CommentOwnerButtonsProps) => (
  <VStack gap={1}>
    {canUpdate ? <CommentEditButton comment={comment} onEdit={onEdit} /> : null}
    {canUpdate ? (
      <AddCommentAttachmentButton
        commentId={comment.id}
        onClientAttachmentCreated={onClientAttachmentCreated}
      />
    ) : null}
    {canDelete ? (
      <CommentDeleteButton
        id={comment.id}
        onBeginDelete={onBeginDelete}
        onCommitDelete={onCommitDelete}
      />
    ) : null}
  </VStack>
);

export { CommentOwnerButtons };
