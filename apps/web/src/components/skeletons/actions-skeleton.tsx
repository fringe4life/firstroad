import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";

const ActionsSkeleton = () => (
  <HStack align="center" gap={2}>
    <Skeleton height={40} width="100%" />
  </HStack>
);

export { ActionsSkeleton };
