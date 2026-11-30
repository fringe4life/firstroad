import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import * as stylex from "@stylexjs/stylex";
import {
  TICKET_ICONS,
  TICKET_STATUS_LABELS,
} from "@/features/ticket/constants";
import type { TicketStats } from "@/features/ticket/queries/get-user-ticket-stats";

interface TicketStatsCardProps {
  stats: TicketStats;
}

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

const TicketStatsCard = ({ stats }: TicketStatsCardProps) => (
  <Card xstyle={styles.card}>
    <VStack gap={6} padding={4}>
      <VStack gap={1}>
        <Heading level={3}>Ticket Statistics</Heading>
        <Text type="supporting">Your ticket activity overview</Text>
      </VStack>
      <HStack align="center" justify="between" width="100%">
        <Text weight="semibold">Total Tickets</Text>
        <Heading level={3}>{stats.total}</Heading>
      </HStack>
      <Divider />
      <VStack gap={4}>
        <HStack align="center" justify="between" width="100%">
          <HStack align="center" gap={2}>
            {TICKET_ICONS.OPEN}
            <Text>{TICKET_STATUS_LABELS.OPEN}</Text>
          </HStack>
          <Text weight="semibold">{stats.open}</Text>
        </HStack>
        <HStack align="center" justify="between" width="100%">
          <HStack align="center" gap={2}>
            {TICKET_ICONS.IN_PROGRESS}
            <Text>{TICKET_STATUS_LABELS.IN_PROGRESS}</Text>
          </HStack>
          <Text weight="semibold">{stats.inProgress}</Text>
        </HStack>
        <HStack align="center" justify="between" width="100%">
          <HStack align="center" gap={2}>
            {TICKET_ICONS.DONE}
            <Text>{TICKET_STATUS_LABELS.DONE}</Text>
          </HStack>
          <Text weight="semibold">{stats.done}</Text>
        </HStack>
      </VStack>
    </VStack>
  </Card>
);

export { TicketStatsCard };
