"use client";

import { useOptimistic, useRef, useState, useTransition } from "react";
import { looseObject, object, safeParse, unknown } from "valibot";
import type {
  AttachmentCreatedPayload,
  AttachmentDeletedPayload,
} from "@/features/attachments/types";
import { getCommentsLoadMore } from "@/features/comment/dal/get-comments";
import type { OptimisticCommentAction } from "@/features/comment/hooks/use-comment-optimistic";
import { commentReducer } from "@/features/comment/hooks/use-comment-optimistic";
import type {
  CommentListPayload,
  CommentState,
  CommentsProps,
} from "@/features/comment/types";
import { NO_PAGINATION } from "@/features/pagination/constants";
import { COMMENT_PAGE_SIZE } from "../constants";
import type { CommentRow } from "../utils/merge-committed-comment";
import { mergeCommittedComment } from "../utils/merge-committed-comment";

interface UseCommentListOptions {
  list: CommentsProps["list"];
  loadMoreOrganizationId: CommentsProps["loadMoreOrganizationId"];
  loadMoreUserId: CommentsProps["loadMoreUserId"];
  metadata: CommentsProps["metadata"];
  ticketSlug: string;
}

interface UseCommentListResult {
  addAttachments: (payload: AttachmentCreatedPayload) => void;
  beginCreate: (
    clientKey: string,
    comment: Extract<OptimisticCommentAction, { type: "add" }>["comment"],
  ) => void;
  beginDelete: (commentId: string) => void;
  beginEdit: (commentId: string, content: string) => void;
  comments: CommentRow[];
  commitDelete: (commentId: string) => void;
  commitUpsert: (outcome: unknown) => boolean;
  hasNextPage: boolean;
  isLoadingMore: boolean;
  loadMore: () => void;
  removeAttachment: (payload: AttachmentDeletedPayload) => void;
}

const commentOutcomeSchema = object({
  data: object({
    comment: looseObject({
      id: unknown(),
    }),
  }),
});

const commentFromOutcome = (
  outcome: unknown,
): CommentListPayload | undefined => {
  const result = safeParse(commentOutcomeSchema, outcome);
  if (!result.success) {
    return;
  }
  return result.output.data.comment as CommentListPayload;
};

const useCommentList = ({
  list,
  loadMoreOrganizationId,
  loadMoreUserId,
  metadata,
  ticketSlug,
}: UseCommentListOptions): UseCommentListResult => {
  const [commentsState, setCommentsState] = useState<CommentState>(() => ({
    list: list ?? [],
    metadata: metadata ?? NO_PAGINATION.metadata,
  }));
  const suppressedCreateKeys = useRef(new Set<string>());
  const pendingCreateKey = useRef<string | null>(null);
  const pendingEditId = useRef<string | undefined>(undefined);
  const [isLoadingMore, startLoadMoreTransition] = useTransition();
  const [comments, addOptimisticUpdate] = useOptimistic(
    commentsState.list,
    (state: CommentRow[], action: OptimisticCommentAction) => {
      if (
        action.type === "add" &&
        suppressedCreateKeys.current.has(action.clientKey)
      ) {
        return state;
      }
      return commentReducer(state, action);
    },
  );

  const beginCreate = (
    clientKey: string,
    comment: Extract<OptimisticCommentAction, { type: "add" }>["comment"],
  ) => {
    pendingCreateKey.current = clientKey;
    pendingEditId.current = undefined;
    addOptimisticUpdate({ clientKey, comment, type: "add" });
  };

  const beginEdit = (commentId: string, content: string) => {
    pendingEditId.current = commentId;
    pendingCreateKey.current = null;
    addOptimisticUpdate({ commentId, content, type: "edit" });
  };

  const commitUpsert = (outcome: unknown): boolean => {
    const comment = commentFromOutcome(outcome);
    const editId = pendingEditId.current;
    const createKey = pendingCreateKey.current;
    pendingCreateKey.current = null;
    pendingEditId.current = undefined;
    if (!comment) {
      return false;
    }
    if (createKey) {
      suppressedCreateKeys.current.add(createKey);
    }
    setCommentsState((previous) => ({
      ...previous,
      list: mergeCommittedComment(previous.list, comment, editId),
    }));
    return true;
  };

  const beginDelete = (commentId: string) => {
    addOptimisticUpdate({ commentId, type: "delete" });
  };

  const commitDelete = (commentId: string) => {
    setCommentsState((previous) => ({
      ...previous,
      list: previous.list.filter((comment) => comment.id !== commentId),
    }));
  };

  const addAttachments = (payload: AttachmentCreatedPayload) => {
    setCommentsState((previous) => ({
      ...previous,
      list: previous.list.map((comment) =>
        comment.id === payload.item.commentId
          ? {
              ...comment,
              attachments: [...(comment.attachments ?? []), ...payload.created],
            }
          : comment,
      ),
    }));
  };

  const removeAttachment = (payload: AttachmentDeletedPayload) => {
    setCommentsState((previous) => ({
      ...previous,
      list: previous.list.map((comment) =>
        comment.id === payload.item.commentId
          ? {
              ...comment,
              attachments: (comment.attachments ?? []).filter(
                (attachment) => attachment.id !== payload.deletedAttachmentId,
              ),
            }
          : comment,
      ),
    }));
  };

  const loadMore = () => {
    const cursor = commentsState.metadata.nextCursor ?? "";
    startLoadMoreTransition(async () => {
      const nextPage = await getCommentsLoadMore(
        ticketSlug,
        cursor,
        COMMENT_PAGE_SIZE,
        loadMoreOrganizationId,
        loadMoreUserId,
      );
      setCommentsState((previous) => ({
        list: [...previous.list, ...(nextPage.list ?? [])],
        metadata: nextPage.metadata,
      }));
    });
  };

  return {
    addAttachments,
    beginCreate,
    beginDelete,
    beginEdit,
    comments,
    commitDelete,
    commitUpsert,
    hasNextPage: commentsState.metadata.hasNextPage,
    isLoadingMore,
    loadMore,
    removeAttachment,
  };
};

export type { UseCommentListResult };
export { useCommentList };
