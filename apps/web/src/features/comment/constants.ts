import type { EditingState } from "./types";

const COMMENT_PAGE_SIZE = 3;

const INITIAL_EDITING_STATE = {
  commentId: undefined,
  content: undefined,
} satisfies EditingState;

export { COMMENT_PAGE_SIZE, INITIAL_EDITING_STATE };
