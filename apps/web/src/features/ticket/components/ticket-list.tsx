import { VStack } from "@astryxdesign/core/VStack";
import { Bug, CircleSlash2 } from "lucide-react";
import { Placeholder } from "@/components/placeholder";
import type { TicketListProps } from "@/features/ticket/types";
import { TicketListRow } from "./ticket-list-row";

const TicketList = ({ sortKey, tickets }: TicketListProps) => {
  if (!tickets) {
    return <Placeholder icon={<Bug />} label="Failed to fetch tickets" />;
  }

  if (tickets.length === 0) {
    return <Placeholder icon={<CircleSlash2 />} label="No tickets found" />;
  }

  return (
    <VStack align="center" gap={4} width="100%">
      {tickets.map((ticket) => (
        <TicketListRow key={ticket.id} sortKey={sortKey} ticket={ticket} />
      ))}
    </VStack>
  );
};

export { TicketList };
