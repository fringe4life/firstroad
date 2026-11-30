"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { GenericComponent } from "@/components/generic-component";
import { CommentItem } from "@/features/comment/components/comment-item";
import type { CommentItemProps } from "@/features/comment/types";
import type { CommentRow } from "@/features/comment/utils/merge-committed-comment";

interface CommentListProps extends Omit<CommentItemProps, "comment"> {
  comments: CommentRow[];
}

const CommentList = ({ comments, ...itemProps }: CommentListProps) => (
  <GenericComponent
    as={VStack}
    Component={CommentItem}
    emptyStateMessage="No comments found"
    errorStateMessage="Failed to fetch comments"
    items={comments}
    // biome-ignore lint/performance/noJsxPropsBind: item props are rest-spread per row
    renderProps={(comment) => ({ comment, ...itemProps })}
    wrapperProps={{ gap: 2 }}
  />
);

export { CommentList };
