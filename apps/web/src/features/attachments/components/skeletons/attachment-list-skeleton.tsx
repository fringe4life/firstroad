import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";

const AttachmentListSkeleton = () => (
  <VStack as="ul" gap={2} width="100%">
    {[1, 2, 3].map((i) => (
      <HStack align="center" as="li" gap={2} key={i} width="100%">
        <Skeleton height={16} width={16} />
        <Skeleton height={16} width="100%" />
        <Skeleton height={32} width={32} />
      </HStack>
    ))}
  </VStack>
);

export { AttachmentListSkeleton };
