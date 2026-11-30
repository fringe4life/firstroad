import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";

const CardHeaderSkeleton = () => (
  <VStack gap={1}>
    <Skeleton height={24} width={120} />
    <Skeleton height={16} width={192} />
  </VStack>
);

export { CardHeaderSkeleton };
