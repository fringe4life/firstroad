import { expect, test } from "bun:test";
import { transformToPaginatedResult } from "@/features/pagination/utils/to-paginated-result";

test("offset pagination points at the next page while rows remain", () => {
  const result = transformToPaginatedResult(
    { items: [{ id: "a" }], itemsCount: 25 },
    { limit: 10, page: 0, type: "offset" },
  );

  expect(result).toEqual({
    list: [{ id: "a" }],
    metadata: {
      count: 25,
      hasNextPage: true,
      nextCursor: "1",
      page: 0,
    },
  });
});

test("offset pagination stops on the last page", () => {
  const result = transformToPaginatedResult(
    { items: [{ id: "z" }], itemsCount: 25 },
    { limit: 10, page: 2, type: "offset" },
  );

  expect(result.metadata.hasNextPage).toBe(false);
  expect(result.metadata.nextCursor).toBeNull();
  expect(result.metadata.page).toBe(2);
});

test("cursor pagination continues when the page is over the limit", () => {
  const items = [{ id: "a" }, { id: "b" }, { id: "c" }];
  const result = transformToPaginatedResult(
    { items, itemsCount: 3 },
    { cursor: null, limit: 2, type: "cursor" },
  );

  expect(result.metadata.hasNextPage).toBe(true);
  expect(result.metadata.nextCursor).toBe("c");
  expect(result.list).toBe(items);
});

test("cursor pagination stops when the page fits the limit", () => {
  const result = transformToPaginatedResult(
    { items: [{ id: "a" }], itemsCount: 1 },
    { cursor: "a", limit: 2, type: "cursor" },
  );

  expect(result.metadata.hasNextPage).toBe(false);
  expect(result.metadata.nextCursor).toBeNull();
});

test("a missing count is zero", () => {
  const result = transformToPaginatedResult(
    { items: [], itemsCount: null },
    { limit: 10, page: 0, type: "offset" },
  );

  expect(result.metadata.count).toBe(0);
  expect(result.metadata.hasNextPage).toBe(false);
});
