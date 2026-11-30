import { VStack } from "@astryxdesign/core/VStack";
import { TicketItemSkeleton } from "./ticket-item-skeleton";

const TicketListSkeleton = () => (
  <VStack align="center" width="100%">
    <VStack gap={4} maxWidth="26.25rem" width="100%">
      <TicketItemSkeleton />
      <TicketItemSkeleton />
      <TicketItemSkeleton />
      <TicketItemSkeleton />
      <TicketItemSkeleton />
    </VStack>
  </VStack>
);

export { TicketListSkeleton };
