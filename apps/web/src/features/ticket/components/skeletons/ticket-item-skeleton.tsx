import { Card } from "@astryxdesign/core/Card";
import { HStack } from "@astryxdesign/core/HStack";
import {
  Layout,
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
} from "@astryxdesign/core/Layout";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";
import { TicketActionBarSkeleton } from "./ticket-action-bar-skeleton";

const TicketItemSkeleton = () => (
  <Card width="100%">
    <Layout
      content={
        <LayoutContent isScrollable={false}>
          <VStack gap={2} width="100%">
            <Skeleton height={16} width="100%" />
            <Skeleton height={16} width="91%" />
            <Skeleton height={16} width="60%" />
          </VStack>
        </LayoutContent>
      }
      footer={
        <LayoutFooter hasDivider>
          <VStack gap={3} width="100%">
            <HStack align="center" justify="between" width="100%">
              <Skeleton height={20} width="80%" />
              <Skeleton height={20} width="20%" />
            </HStack>
            <TicketActionBarSkeleton />
          </VStack>
        </LayoutFooter>
      }
      header={
        <LayoutHeader hasDivider>
          <HStack align="center" gap={2} width="100%">
            <Skeleton height={24} radius="rounded" width={24} />
            <Skeleton height={20} width="100%" />
          </HStack>
        </LayoutHeader>
      }
      height="auto"
    />
  </Card>
);

export { TicketItemSkeleton };
