import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";
import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  card: {
    "@media (min-width: 768px)": {
      display: "grid",
      gridRow: "span 2",
      gridTemplateRows: "subgrid",
    },
    width: "100%",
  },
});

const TicketStatsCardSkeleton = () => (
  <Card xstyle={styles.card}>
    <VStack gap={6} padding={4}>
      <VStack gap={2} width="100%">
        <Skeleton height={24} width={180} />
        <Skeleton height={16} width={220} />
      </VStack>
      <HStack align="center" justify="between" width="100%">
        <Skeleton height={24} width={128} />
        <Skeleton height={32} width={48} />
      </HStack>
      <Divider />
      <VStack gap={4}>
        <HStack align="center" justify="between" width="100%">
          <HStack align="center" gap={2}>
            <Skeleton height={20} width={20} />
            <Skeleton height={16} width={64} />
          </HStack>
          <Skeleton height={20} width={32} />
        </HStack>
        <HStack align="center" justify="between" width="100%">
          <HStack align="center" gap={2}>
            <Skeleton height={20} width={20} />
            <Skeleton height={16} width={96} />
          </HStack>
          <Skeleton height={20} width={32} />
        </HStack>
        <HStack align="center" justify="between" width="100%">
          <HStack align="center" gap={2}>
            <Skeleton height={20} width={20} />
            <Skeleton height={16} width={64} />
          </HStack>
          <Skeleton height={20} width={32} />
        </HStack>
      </VStack>
    </VStack>
  </Card>
);

export { TicketStatsCardSkeleton };
