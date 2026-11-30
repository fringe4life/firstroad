import { Card } from "@astryxdesign/core/Card";
import { HStack } from "@astryxdesign/core/HStack";
import { Layout, LayoutContent, LayoutHeader } from "@astryxdesign/core/Layout";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";
import { AttachmentListSkeleton } from "@/features/attachments/components/skeletons/attachment-list-skeleton";

const CommentItemSkeleton = () => (
  <HStack align="start" gap={2}>
    <Card maxWidth="26.25rem" width="100%">
      <Layout
        content={
          <LayoutContent isScrollable={false}>
            <VStack gap={2} width="100%">
              <Skeleton height={16} width="100%" />
              <Skeleton height={16} width="75%" />
              <AttachmentListSkeleton />
            </VStack>
          </LayoutContent>
        }
        header={
          <LayoutHeader hasDivider>
            <HStack align="center" gap={3}>
              <Skeleton height={32} radius="rounded" width={32} />
              <VStack gap={1}>
                <Skeleton height={16} width={96} />
                <Skeleton height={12} width={64} />
              </VStack>
            </HStack>
          </LayoutHeader>
        }
        height="auto"
      />
    </Card>
    <VStack gap={1}>
      <Skeleton height={36} width={36} />
    </VStack>
  </HStack>
);

export { CommentItemSkeleton };
