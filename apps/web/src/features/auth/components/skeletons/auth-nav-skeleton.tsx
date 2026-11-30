import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";

const AuthNavSkeleton = () => (
  <HStack gap={1}>
    <Skeleton height={32} width={86} />
    <Skeleton height={32} width={77} />
  </HStack>
);

export { AuthNavSkeleton };
