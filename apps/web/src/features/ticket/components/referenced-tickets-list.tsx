import { VStack } from "@astryxdesign/core/VStack";
import { CardCompact } from "@/components/card-compact";
import { Placeholder } from "@/components/placeholder";
import type { ReferencedTicketsProps } from "../types";
import { ReferencedTicketItem } from "./referenced-ticket-item";

const ReferencedTickets = ({ referencedTickets }: ReferencedTicketsProps) => {
  if (!referencedTickets || referencedTickets.length === 0) {
    return <Placeholder label="No referenced tickets found" />;
  }

  return (
    <CardCompact
      content={
        <VStack gap={2} width="100%">
          {referencedTickets.map((referencedTicket) => (
            <ReferencedTicketItem
              key={referencedTicket.slug}
              referencedTicket={referencedTicket}
            />
          ))}
        </VStack>
      }
      description="Tickets that have been referenced in comments"
      title="Referenced Tickets"
    />
  );
};

export { ReferencedTickets };
