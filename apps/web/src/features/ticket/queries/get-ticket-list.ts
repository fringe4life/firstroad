import type { TicketListFilter } from "@firstroad/db/client-types";
import { cacheTag } from "next/cache";
import { ticketsCache } from "@/utils/cache-tags";
import { requireIncluded } from "@/utils/require-included";
import { ticketsWithUser } from "./ticket-query";

const getTicketList = async ({
  filter,
  takeAmount,
  skip,
}: {
  filter: TicketListFilter;
  takeAmount: number;
  skip: number;
}) => {
  "use cache: remote";
  cacheTag(ticketsCache());
  const tickets = await ticketsWithUser(filter)
    .offset(skip)
    .limit(takeAmount)
    .all();
  return tickets.map((ticket) => ({
    ...ticket,
    user: requireIncluded(ticket.user, "user"),
  }));
};

export { getTicketList };
