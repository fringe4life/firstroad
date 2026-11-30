import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";

const AcceptInvitationCardSkeleton = () => (
  <VStack gap={6} width="100%">
    <VStack align="center" gap={2} width="100%">
      <Skeleton height={16} width="100%" />
      <Skeleton height={16} width="75%" />
      <Skeleton height={12} width={192} />
    </VStack>

    <HStack gap={3} justify="center" width="100%">
      <Skeleton height={40} width="100%" />
      <Skeleton height={40} width={120} />
    </HStack>
  </VStack>
);

export { AcceptInvitationCardSkeleton };
