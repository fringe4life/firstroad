import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";

const OtpVerifyFormSkeleton = () => (
  <VStack gap={4} width="100%">
    <Skeleton height={16} width={192} />
    <VStack gap={2} width="100%">
      <Skeleton height={16} width={128} />
      <HStack align="center" gap={2}>
        <HStack gap={0.5}>
          <Skeleton height={36} width={36} />
          <Skeleton height={36} width={36} />
          <Skeleton height={36} width={36} />
        </HStack>
        <Skeleton aria-hidden height={16} width={16} />
        <HStack gap={0.5}>
          <Skeleton height={36} width={36} />
          <Skeleton height={36} width={36} />
          <Skeleton height={36} width={36} />
        </HStack>
      </HStack>
    </VStack>
    <Skeleton height={40} width="100%" />
  </VStack>
);

export { OtpVerifyFormSkeleton };
