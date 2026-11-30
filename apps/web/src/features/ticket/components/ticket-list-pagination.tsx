import { VStack } from "@astryxdesign/core/VStack";
import * as stylex from "@stylexjs/stylex";
import { ViewTransition } from "react";
import { Pagination } from "@/features/pagination/components/nuqs-pagination";
import { PaginatedTransitions } from "@/features/pagination/components/paginated-transitions";
import { searchParamsCache } from "@/features/pagination/pagination-search-params";
import { getTickets } from "../dal/get-tickets";
import type { TicketsProps } from "../types";
import { TicketListSkeleton } from "./skeletons/ticket-list-skeleton";
import { TicketList } from "./ticket-list";

const styles = stylex.create({
  pagination: {
    width: "100%",
  },
});

const TicketListPagination = async ({
  searchParams,
  userId,
  byOrganisation,
}: TicketsProps) => {
  const resolved = await searchParams;
  const { sortKey } = searchParamsCache.parse(resolved);
  const { list: tickets, metadata } = await getTickets(
    searchParams,
    userId,
    byOrganisation,
  );

  return (
    <>
      <PaginatedTransitions
        fallback={<TicketListSkeleton />}
        metadata={{
          page: metadata.page,
        }}
      >
        <TicketList sortKey={sortKey} tickets={tickets} />
      </PaginatedTransitions>
      <VStack maxWidth="26.25rem" width="100%" xstyle={styles.pagination}>
        <ViewTransition>
          <Pagination metadata={metadata} />
        </ViewTransition>
      </VStack>
    </>
  );
};

export { TicketListPagination };
