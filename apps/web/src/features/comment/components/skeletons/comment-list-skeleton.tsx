import { VStack } from "@astryxdesign/core/VStack";
import { CommentItemSkeleton } from "./comment-item-skeleton";

const CommentListSkeleton = () => (
  <VStack gap={2}>
    <CommentItemSkeleton />
    <CommentItemSkeleton />
    <CommentItemSkeleton />
  </VStack>
);

export { CommentListSkeleton };
