import { Card } from "@astryxdesign/core/Card";
import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";

const CommentFormSkeleton = () => (
  <Card padding={4}>
    <VStack gap={4} width="100%">
      <VStack gap={2} width="100%">
        <Skeleton height={24} width={160} />
        <Skeleton height={16} width={220} />
      </VStack>
      <VStack gap={2} width="100%">
        <Skeleton height={20} width={128} />
        <Skeleton height={100} width="100%" />
      </VStack>
      <HStack gap={2}>
        <Skeleton height={40} width={128} />
        <Skeleton height={40} width={128} />
      </HStack>
    </VStack>
  </Card>
);

export { CommentFormSkeleton };
