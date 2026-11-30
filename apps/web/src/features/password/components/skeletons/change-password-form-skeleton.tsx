import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";

const ChangePasswordFormSkeleton = () => (
  <VStack gap={4} width="100%">
    <VStack gap={2} width="100%">
      <Skeleton height={16} width={128} />
      <Skeleton height={40} width="100%" />
    </VStack>
    <VStack gap={2} width="100%">
      <Skeleton height={16} width={112} />
      <Skeleton height={40} width="100%" />
    </VStack>
    <VStack gap={2} width="100%">
      <Skeleton height={16} width={160} />
      <Skeleton height={40} width="100%" />
    </VStack>
    <HStack align="center" gap={2}>
      <Skeleton height={16} width={16} />
      <Skeleton height={16} width={192} />
    </HStack>
    <Skeleton height={40} width="100%" />
  </VStack>
);

export { ChangePasswordFormSkeleton };
