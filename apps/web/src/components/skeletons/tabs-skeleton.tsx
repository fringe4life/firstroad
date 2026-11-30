import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";

const TabsSkeleton = () => (
  <HStack gap={1}>
    <Skeleton height={32} width={96} />
    <Skeleton height={32} width={96} />
  </HStack>
);

export { TabsSkeleton };
