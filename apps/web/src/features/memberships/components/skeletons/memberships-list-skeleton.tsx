import { TableBody, TableRow } from "@astryxdesign/core/Table";
import { MembershipsListItemSkeleton } from "./memberships-list-item-skeleton";
import type { MembershipsSkeletonProps } from "./memberships-skeleton";

const MembershipsListSkeleton = ({ rows = 5 }: MembershipsSkeletonProps) => (
  <TableBody>
    {Array.from({ length: rows }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: just a skeleton
      <TableRow key={i}>
        <MembershipsListItemSkeleton />
      </TableRow>
    ))}
  </TableBody>
);

export { MembershipsListSkeleton };
