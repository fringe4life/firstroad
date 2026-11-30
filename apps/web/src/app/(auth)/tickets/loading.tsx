import { Center } from "@astryxdesign/core/Center";
import { VStack } from "@astryxdesign/core/VStack";
import { CardCompact } from "@/components/card-compact";
import { Heading } from "@/components/heading";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { PaginationSkeleton } from "@/features/pagination/components/skeletons/pagination-skeleton";
import { TicketsControlSkeleton } from "@/features/ticket/components/skeletons/ticket-controls-skeleton";
import { TicketFormSkeleton } from "@/features/ticket/components/skeletons/ticket-form-skeleton";
import { TicketListSkeleton } from "@/features/ticket/components/skeletons/ticket-list-skeleton";

const TicketsLoading = () => (
  <VStack gap={8} height="100%" width="100%">
    <Heading description="All your tickets at one place" title="My Tickets" />
    <ReducedMotionFallback>
      <Center axis="horizontal" width="100%">
        <VStack maxWidth="26.25rem" width="100%">
          <CardCompact
            content={<TicketFormSkeleton />}
            description="A new ticket will be created"
            title="Create Ticket"
          />
        </VStack>
      </Center>
      <VStack gap={4} width="100%">
        <TicketsControlSkeleton />
        <TicketListSkeleton />
        <PaginationSkeleton />
      </VStack>
    </ReducedMotionFallback>
  </VStack>
);
export default TicketsLoading;
