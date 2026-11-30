import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";

const ResetPasswordFormSkeleton = () => (
  <VStack gap={6} width="100%">
    <VStack gap={2} width="100%">
      <Skeleton height={16} width={128} />
      <Skeleton height={40} width="100%" />
    </VStack>
    <VStack gap={2} width="100%">
      <Skeleton height={16} width={160} />
      <Skeleton height={40} width="100%" />
    </VStack>
    <Skeleton height={40} width="100%" />
  </VStack>
);

export { ResetPasswordFormSkeleton };
