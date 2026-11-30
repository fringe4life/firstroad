"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { CommentCreateForm } from "@/features/comment/components/comment-create-form";
import { CommentFormCard } from "@/features/comment/components/comment-form-card";
import { CommentList } from "@/features/comment/components/comment-list";
import { CommentPagination } from "@/features/comment/components/comment-pagination";
import { useCommentEditor } from "@/features/comment/hooks/use-comment-editor";
import { useCommentList } from "@/features/comment/hooks/use-comment-list";
import type { CommentsProps } from "@/features/comment/types";

const Comments = ({
  canCreate,
  list,
  loadMoreOrganizationId,
  loadMoreUserId,
  metadata,
  ticketId,
  ticketSlug,
  userId,
  userName,
}: CommentsProps) => {
  const editor = useCommentEditor();
  const thread = useCommentList({
    list,
    loadMoreOrganizationId,
    loadMoreUserId,
    metadata,
    ticketSlug,
  });

  return (
    <VStack gap={2} height="100%">
      <CommentFormCard
        canCreate={canCreate}
        editingState={editor.editingState}
        formRef={editor.formRef}
        userId={userId}
      >
        <CommentCreateForm
          editingState={editor.editingState}
          onBeginCreate={thread.beginCreate}
          onBeginEdit={thread.beginEdit}
          onClear={editor.clear}
          onCommitUpsert={thread.commitUpsert}
          ticketId={ticketId}
          userId={userId}
          userName={userName}
        />
      </CommentFormCard>
      <VStack gap={2} height="100%">
        <CommentList
          comments={thread.comments}
          onAttachmentCreated={thread.addAttachments}
          onAttachmentDeleted={thread.removeAttachment}
          onBeginDelete={thread.beginDelete}
          onCommitDelete={thread.commitDelete}
          onEdit={editor.edit}
          userId={userId}
        />
        <CommentPagination
          hasNextPage={thread.hasNextPage}
          isLoadingMore={thread.isLoadingMore}
          onLoadMore={thread.loadMore}
        />
      </VStack>
    </VStack>
  );
};

export { Comments };
