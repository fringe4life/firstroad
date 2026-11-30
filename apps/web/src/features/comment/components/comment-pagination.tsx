"use client";

import { Button } from "@astryxdesign/core/Button";
import { Text } from "@astryxdesign/core/Text";
import { Activity } from "react";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { CommentListSkeleton } from "@/features/comment/components/skeletons/comment-list-skeleton";

interface CommentPaginationProps {
  hasNextPage: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
}

const CommentPagination = ({
  hasNextPage,
  isLoadingMore,
  onLoadMore,
}: CommentPaginationProps) => {
  if (!hasNextPage) {
    return (
      <Text display="block" justify="end" type="supporting">
        No more comments
      </Text>
    );
  }

  return (
    <>
      <Activity mode={isLoadingMore ? "visible" : "hidden"}>
        <ReducedMotionFallback>
          <CommentListSkeleton />
        </ReducedMotionFallback>
      </Activity>
      <Activity mode="visible">
        <Button
          isDisabled={isLoadingMore}
          label={isLoadingMore ? "Loading..." : "Load More Comments"}
          onClick={onLoadMore}
          variant="ghost"
          width="100%"
        />
      </Activity>
    </>
  );
};

export { CommentPagination };
