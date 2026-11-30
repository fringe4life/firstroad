import { VStack } from "@astryxdesign/core/VStack";
import { TicketActions } from "@/features/ticket/components/ticket-actions";
import { TicketCard } from "@/features/ticket/components/ticket-card";
import type { TicketWithAccess } from "@/features/ticket/types";

interface TicketListRowProps {
  sortKey: string;
  ticket: TicketWithAccess;
}

const TicketListRow = ({ ticket, sortKey }: TicketListRowProps) => {
  const { id, slug, status } = ticket;

  return (
    <VStack
      data-owner={ticket.isOwner ? "true" : undefined}
      maxWidth="26.25rem"
      width="100%"
    >
      <TicketCard
        actions={
          <TicketActions
            canDelete={ticket.canDelete}
            canUpdate={ticket.canUpdate}
            isOwner={ticket.isOwner}
            ticket={{ id, slug, status }}
          />
        }
        isOwner={ticket.isOwner}
        sortKey={sortKey}
        ticket={ticket}
        variant="list"
      />
    </VStack>
  );
};

export { TicketListRow };
