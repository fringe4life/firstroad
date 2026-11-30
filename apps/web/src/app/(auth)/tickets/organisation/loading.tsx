import { Center } from "@astryxdesign/core/Center";
import { VStack } from "@astryxdesign/core/VStack";
import { CardCompact } from "@/components/card-compact";
import { Heading } from "@/components/heading";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { TicketsControlSkeleton } from "@/features/ticket/components/skeletons/ticket-controls-skeleton";
import { TicketFormSkeleton } from "@/features/ticket/components/skeletons/ticket-form-skeleton";
import { TicketListSkeleton } from "@/features/ticket/components/skeletons/ticket-list-skeleton";

const TicketsOrganisationLoading = () => (
  <>
    <Heading
      description="All your organisation's tickets at one place"
      title="Our Tickets"
    />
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
      <TicketsControlSkeleton />
      <TicketListSkeleton />
    </ReducedMotionFallback>
  </>
);

export default TicketsOrganisationLoading;
