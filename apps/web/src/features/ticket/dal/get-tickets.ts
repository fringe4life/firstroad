"use server";

import type { TicketListFilter } from "@firstroad/db/client-types";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { SearchParams } from "nuqs/server";
import { getUser } from "@/features/auth/queries/get-user";
import type { User } from "@/features/auth/types";
import { getMemberPermissionsBatch } from "@/features/memberships/queries/get-member-permissions-batch";
import { getUserOrgIds } from "@/features/memberships/queries/get-user-org-ids";
import { paginateItems } from "@/features/pagination/dal/paginate-items";
import { searchParamsCache } from "@/features/pagination/pagination-search-params";
import type { LimitItem, PaginatedResult } from "@/features/pagination/types";
import { transformToPaginatedResult } from "@/features/pagination/utils/to-paginated-result";
import { addTicketsAccess } from "@/features/ticket/dal/add-tickets-access";
import { getTicketList } from "@/features/ticket/queries/get-ticket-list";
import { getTicketsCount } from "@/features/ticket/queries/get-tickets-count";
import type { TicketWithAccess } from "@/features/ticket/types";
import { onboardingPath, signInPath } from "@/path";
import type { Maybe } from "@/types";

const requireOrganisationId = (
  byOrganisation: boolean,
  user: Maybe<User>,
): string | undefined => {
  if (!byOrganisation) {
    return;
  }
  if (!user) {
    redirect(signInPath());
  }
  if (!user.activeOrganizationId) {
    redirect(onboardingPath());
  }
  return user.activeOrganizationId;
};

const ticketSortKey = (rawSortKey: string): TicketListFilter["sortKey"] =>
  rawSortKey === "bounty" || rawSortKey === "deadline"
    ? rawSortKey
    : "createdAt";

const loadTicketPage = (
  filter: TicketListFilter,
  skip: number,
  takeAmount: number,
) =>
  paginateItems({
    getItems: () => getTicketList({ filter, skip, takeAmount }),
    getItemsCount: () => getTicketsCount({ filter }),
  });

const toTicketPage = async (
  items: Awaited<ReturnType<typeof addTicketsAccess>>,
  itemsCount: number | null | undefined,
  page: number,
  limit: LimitItem,
): Promise<PaginatedResult<TicketWithAccess>> =>
  transformToPaginatedResult(
    { items, itemsCount },
    { limit, page, type: "offset" },
  );

const loadOwnTickets = async (
  user: User,
  filter: TicketListFilter,
  skip: number,
  takeAmount: number,
  page: number,
  limit: LimitItem,
): Promise<PaginatedResult<TicketWithAccess>> => {
  const [result, orgIds] = await Promise.all([
    loadTicketPage(filter, skip, takeAmount),
    getUserOrgIds(user.id),
  ]);
  const permissionsMap = await getMemberPermissionsBatch(
    user.id,
    orgIds,
    "TICKET",
  );
  const ticketsWithAccess = await addTicketsAccess(result.items, user, {
    allOwned: true,
    permissionsMap,
  });
  return toTicketPage(ticketsWithAccess, result.itemsCount, page, limit);
};

const loadBrowseTickets = async (
  user: Maybe<User>,
  filter: TicketListFilter,
  skip: number,
  takeAmount: number,
  page: number,
  limit: LimitItem,
): Promise<PaginatedResult<TicketWithAccess>> => {
  const result = await loadTicketPage(filter, skip, takeAmount);
  const ticketsWithAccess = await addTicketsAccess(result.items, user);
  return toTicketPage(ticketsWithAccess, result.itemsCount, page, limit);
};

export const getTickets = async (
  searchParams: Promise<SearchParams>,
  filterUserId?: Exclude<Maybe<string>, null>,
  byOrganisation = false,
): Promise<PaginatedResult<TicketWithAccess>> => {
  await connection();
  const { user } = await getUser();
  const organizationId = requireOrganisationId(byOrganisation, user);
  const resolvedSearchParams = await searchParams;
  const { search, sortKey, sortValue, page, limit } =
    searchParamsCache.parse(resolvedSearchParams);
  const filter: TicketListFilter = {
    organizationId,
    search,
    sortKey: ticketSortKey(sortKey),
    sortValue,
    userId: byOrganisation ? undefined : filterUserId,
  };
  const skip = page * limit;

  if (filterUserId && user && filterUserId === user.id) {
    return loadOwnTickets(user, filter, skip, limit, page, limit);
  }

  return loadBrowseTickets(user, filter, skip, limit, page, limit);
};
