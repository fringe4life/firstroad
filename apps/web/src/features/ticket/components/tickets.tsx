import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import * as stylex from "@stylexjs/stylex";
import { Suspense } from "react";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { Suspend } from "@/components/suspend";
import { PaginationSkeleton } from "@/features/pagination/components/skeletons/pagination-skeleton";
import { TicketSearchInput } from "@/features/ticket/components/ticket-search-input";
import { TicketSortSelect } from "@/features/ticket/components/ticket-select-sort";
import { TICKET_SORT_OPTIONS } from "@/features/ticket/constants";
import type { TicketsProps } from "@/features/ticket/types";
import { TicketsControlSkeleton } from "./skeletons/ticket-controls-skeleton";
import { TicketListSkeleton } from "./skeletons/ticket-list-skeleton";
import { TicketListPagination } from "./ticket-list-pagination";

const styles = stylex.create({
  controls: {
    "@media (min-width: 450px)": {
      gridTemplateColumns: "0.55fr 0.45fr",
    },
    gridTemplateColumns: "2fr 1fr",
    width: "100%",
  },
  root: {
    marginInline: "auto",
  },
});

const Tickets = ({ searchParams, userId, byOrganisation }: TicketsProps) => (
  <VStack
    align="center"
    gap={4}
    maxWidth="30rem"
    width="100%"
    xstyle={styles.root}
  >
    <Suspend fallback={<TicketsControlSkeleton />}>
      <Grid
        columns={2}
        gap={2}
        maxWidth="26.25rem"
        width="100%"
        xstyle={styles.controls}
      >
        <TicketSearchInput placeholder="Search tickets ..." />
        <TicketSortSelect options={TICKET_SORT_OPTIONS} />
      </Grid>
    </Suspend>
    <Suspense
      fallback={
        <ReducedMotionFallback>
          <TicketListSkeleton />
          <PaginationSkeleton />
        </ReducedMotionFallback>
      }
    >
      <TicketListPagination
        byOrganisation={byOrganisation}
        searchParams={searchParams}
        userId={userId}
      />
    </Suspense>
  </VStack>
);

export { Tickets };
