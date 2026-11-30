import type { CommentListPayload } from "../types";

export type OptimisticCommentAction =
  | {
      clientKey: string;
      comment: Omit<CommentListPayload, "id" | "createdAt" | "updatedAt">;
      type: "add";
    }
  | { type: "edit"; commentId: string; content: string }
  | { type: "delete"; commentId: string };

export const commentReducer = (
  state: CommentListPayload[],
  action: OptimisticCommentAction,
): CommentListPayload[] => {
  switch (action.type) {
    case "add":
      return [
        {
          ...action.comment,
          createdAt: new Date().toISOString(),
          id: action.clientKey,
          updatedAt: new Date().toISOString(),
        },
        ...state.filter((comment) => comment.id !== action.clientKey),
      ];
    case "edit": {
      // Update content and move to beginning (reflects updatedAt change)
      const updated = state.map((comment) =>
        comment.id === action.commentId
          ? {
              ...comment,
              content: action.content,
              updatedAt: new Date().toISOString(),
            }
          : comment,
      );
      // Move edited comment to top
      const edited = updated.find((c) => c.id === action.commentId);
      const others = updated.filter((c) => c.id !== action.commentId);
      return edited ? [edited, ...others] : updated;
    }
    case "delete":
      return state.filter((comment) => comment.id !== action.commentId);
    default:
      throw new Error("shouldnt happen") as never;
  }
};
