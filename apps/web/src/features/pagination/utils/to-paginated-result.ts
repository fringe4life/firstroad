import { NO_PAGINATION } from "@/features/pagination/constants";
import type {
  CursorPaginationType,
  OffsetPaginationType,
  PaginatedResult,
  PaginationType,
  RawPaginatedResult,
} from "@/features/pagination/types";
import type { Id } from "@/types";

const transformOffsetToPaginatedResult = <T extends Id>(
  { items, itemsCount }: RawPaginatedResult<T>,
  pagination: OffsetPaginationType,
): PaginatedResult<T> => {
  const list = items;
  const totalCount = itemsCount ?? 0;
  const hasNextPage = (pagination.page + 1) * pagination.limit < totalCount;
  const nextCursor = hasNextPage ? String(pagination.page + 1) : null;

  return {
    list,
    metadata: {
      count: totalCount,
      hasNextPage,
      nextCursor,
      page: pagination.page,
    },
  };
};

const transformCursorToPaginatedResult = <T extends Id>(
  { items, itemsCount }: RawPaginatedResult<T>,
  pagination: CursorPaginationType,
): PaginatedResult<T> => {
  // TODO: fix this to also determine hasPreviousPage, to reverse items if needed etc
  const list = items;
  const totalCount = itemsCount ?? 0;
  const hasNextPage = list ? list.length > pagination.limit : false;
  const nextCursor = hasNextPage ? (list?.at(-1)?.id ?? null) : null;

  return {
    list,
    metadata: {
      count: totalCount,
      hasNextPage,
      nextCursor,
      page: 0,
    },
  };
};

/**
 * @abstract transformation function to convert raw pagination result to paginated result
 * @param RawPaginationResult { items, itemsCount }
 * @param PaginationType { type, page, limit }
 * @returns PaginatedResult { list, metadata }
 */
const transformToPaginatedResult = <T extends Id>(
  raw: RawPaginatedResult<T>,
  pagination: PaginationType,
): PaginatedResult<T> => {
  if (pagination.type === "offset") {
    return transformOffsetToPaginatedResult(raw, pagination);
  }
  if (pagination.type === "cursor") {
    return transformCursorToPaginatedResult(raw, pagination);
  }
  return NO_PAGINATION;
};

export { transformToPaginatedResult };
