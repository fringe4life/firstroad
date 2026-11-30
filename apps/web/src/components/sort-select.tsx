"use client";

import { Selector } from "@astryxdesign/core/Selector";
import { LucideArrowUpDown } from "lucide-react";
import { startTransition } from "react";
import { createKey } from "@/utils/create-key";
import { isSortOrder } from "@/utils/is-sort-order";

export interface SortOption {
  label: string;
  sortKey: string;
  sortValue: "asc" | "desc";
}

export interface SortObject extends Pick<SortOption, "sortKey" | "sortValue"> {}

interface SortSelectProps {
  onValueChange: (sort: SortObject) => void;
  options: readonly SortOption[];
  value: SortObject;
}

const SortSelect = ({ options, value, onValueChange }: SortSelectProps) => {
  const handleSortChange = (compositeKey: string) => {
    const [sortKey, sortValue] = compositeKey.split("_");
    if (!isSortOrder(sortValue)) {
      return;
    }
    startTransition(() => {
      onValueChange({ sortKey, sortValue });
    });
  };

  return (
    <Selector
      isLabelHidden
      label="Sort"
      onChange={handleSortChange}
      options={options.map((option) => ({
        label: option.label,
        value: createKey(option),
      }))}
      startIcon={<LucideArrowUpDown />}
      value={createKey(value)}
      width="100%"
    />
  );
};

export { SortSelect };
