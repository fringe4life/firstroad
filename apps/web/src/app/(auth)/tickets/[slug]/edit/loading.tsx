import { Center } from "@astryxdesign/core/Center";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";
import { CardCompact } from "@/components/card-compact";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { TicketFormSkeleton } from "@/features/ticket/components/skeletons/ticket-form-skeleton";

const TicketEditLoading = () => (
  <ReducedMotionFallback>
    <Skeleton height={20} width="100%" />
    <Center axis="horizontal" width="100%">
      <VStack maxWidth="30rem" width="100%">
        <CardCompact
          content={<TicketFormSkeleton />}
          description="Edit your ticket"
          title="Edit Ticket"
        />
      </VStack>
    </Center>
  </ReducedMotionFallback>
);

export default TicketEditLoading;
