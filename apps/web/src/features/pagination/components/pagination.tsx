"use client";

import { HStack } from "@astryxdesign/core/HStack";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Selector } from "@astryxdesign/core/Selector";
import { Text } from "@astryxdesign/core/Text";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { MouseEventHandler } from "react";
import { addTransitionType, startTransition } from "react";
import { DEFAULT_LIMIT, LIMITS } from "@/features/pagination/constants";
import type { LimitItem, PaginationProps } from "@/features/pagination/types";

const OffsetPagination = ({
  pagination,
  setPagination,
  metadata,
}: PaginationProps) => {
  const { page, limit } = pagination;
  const startOffset = page * limit + 1;
  const endOffset = startOffset - 1 + limit;
  const actualEndOffset = Math.min(endOffset, metadata.count);
  const label = `${startOffset} - ${actualEndOffset} of ${metadata.count}`;

  const handleNextPage: MouseEventHandler<HTMLButtonElement> = () => {
    startTransition(async () => {
      addTransitionType("forwards");
      await setPagination({
        ...pagination,
        page: page + 1,
      });
    });
  };

  const handlePreviousPage: MouseEventHandler<HTMLButtonElement> = () => {
    startTransition(async () => {
      addTransitionType("backwards");
      await setPagination({
        ...pagination,
        page: page - 1,
      });
    });
  };

  const handleLimitChange = (value: string) => {
    const valueAsLimit: LimitItem =
      LIMITS.find((item) => item.toString() === value) ?? DEFAULT_LIMIT;
    startTransition(async () => {
      await setPagination({
        ...pagination,
        limit: valueAsLimit,
        page: 0,
      });
    });
  };

  return (
    <HStack align="center" justify="between" width="100%">
      <Text type="supporting">{label}</Text>
      <HStack align="center" gap={2}>
        <Selector
          isLabelHidden
          label="Items per page"
          onChange={handleLimitChange}
          options={LIMITS.map((item) => ({
            label: String(item),
            value: String(item),
          }))}
          value={limit.toString()}
        />
        <IconButton
          icon={<ChevronLeftIcon />}
          isDisabled={page < 1}
          label="Previous page"
          onClick={handlePreviousPage}
          variant="secondary"
        />
        <IconButton
          icon={<ChevronRightIcon />}
          isDisabled={!metadata.hasNextPage}
          label="Next page"
          onClick={handleNextPage}
          variant="secondary"
        />
      </HStack>
    </HStack>
  );
};

export { OffsetPagination };
