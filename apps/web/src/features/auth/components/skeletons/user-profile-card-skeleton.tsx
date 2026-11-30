import { Card } from "@astryxdesign/core/Card";
import { HStack } from "@astryxdesign/core/HStack";
import { Layout, LayoutContent, LayoutHeader } from "@astryxdesign/core/Layout";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";
import { CardHeaderSkeleton } from "@/components/skeletons/card-header-skeleton";

const UserProfileCardSkeleton = () => (
  <Card>
    <Layout
      content={
        <LayoutContent isScrollable={false}>
          <VStack gap={6}>
            <HStack align="center" gap={4}>
              <Skeleton height={64} radius="rounded" width={64} />
              <Skeleton height={24} width={128} />
            </HStack>
            <HStack align="center" gap={3}>
              <Skeleton height={20} width={20} />
              <Skeleton height={16} width={192} />
            </HStack>
            <HStack align="center" gap={3}>
              <Skeleton height={20} width={20} />
              <Skeleton height={16} width={128} />
            </HStack>
            <HStack align="center" gap={3}>
              <Skeleton height={20} width={20} />
              <Skeleton height={16} width={160} />
            </HStack>
          </VStack>
        </LayoutContent>
      }
      header={
        <LayoutHeader hasDivider>
          <CardHeaderSkeleton />
        </LayoutHeader>
      }
      height="auto"
    />
  </Card>
);

export { UserProfileCardSkeleton };
