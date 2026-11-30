import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { IconButtonSkeleton } from "@/components/skeletons/icon-button-skeleton";

const PaginationSkeleton = () => (
  <HStack align="center" height={40} justify="between" width="100%">
    <Skeleton height={16} width="12ch" />
    <HStack align="center" gap={2}>
      <Skeleton height={40} width={64} />
      <IconButtonSkeleton />
      <IconButtonSkeleton />
    </HStack>
  </HStack>
);

export { PaginationSkeleton };
