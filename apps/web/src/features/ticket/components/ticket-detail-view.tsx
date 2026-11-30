import { VStack } from "@astryxdesign/core/VStack";
import * as stylex from "@stylexjs/stylex";
import { TicketCard } from "@/features/ticket/components/ticket-card";
import type { BaseTicket } from "@/features/ticket/types";

interface TicketDetailViewProps {
  /** Slot for footer actions. Wrap in HasAuthSuspense with TicketActionBarSkeleton fallback. */
  actionsSlot?: React.ReactNode;
  attachmentsSlot?: React.ReactNode;
  commentsSlot?: React.ReactNode;
  referencedTicketsSlot?: React.ReactNode;
  ticket: BaseTicket;
}

const styles = stylex.create({
  root: {
    justifySelf: "center",
  },
});

/**
 * Ticket component for detail pages.
 * Uses slots for attachments/comments and for footer actions.
 * Pass actionsSlot wrapped in HasAuthSuspense so the card renders immediately
 * and actions stream in after auth.
 */
const TicketDetailView = ({
  ticket,
  attachmentsSlot,
  commentsSlot,
  actionsSlot,
  referencedTicketsSlot,
}: TicketDetailViewProps) => (
  <VStack
    gap={4}
    maxWidth="30rem"
    minHeight="100%"
    width="100%"
    xstyle={styles.root}
  >
    <TicketCard actions={actionsSlot} ticket={ticket} variant="detail" />
    {attachmentsSlot}
    {referencedTicketsSlot}
    {commentsSlot}
  </VStack>
);

export { TicketDetailView };
