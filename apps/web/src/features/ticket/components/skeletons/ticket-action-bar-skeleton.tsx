import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";

const TicketActionBarSkeleton = () => (
  <HStack gap={2} width="100%">
    <Skeleton height={32} width="100%" />
    <Skeleton height={32} width="100%" />
    <Skeleton height={32} width="100%" />
  </HStack>
);

export { TicketActionBarSkeleton };
