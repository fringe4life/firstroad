import { Card } from "@astryxdesign/core/Card";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";
import { AttachmentFormSkeleton } from "./attachment-form-skeleton";
import { AttachmentListSkeleton } from "./attachment-list-skeleton";

const AttachmentsSkeleton = () => (
  <Card padding={4}>
    <VStack gap={4} width="100%">
      <VStack gap={2} width="100%">
        <Skeleton height={24} width={160} />
        <Skeleton height={16} width={220} />
      </VStack>
      <AttachmentListSkeleton />
      <AttachmentFormSkeleton />
    </VStack>
  </Card>
);

export { AttachmentsSkeleton };
