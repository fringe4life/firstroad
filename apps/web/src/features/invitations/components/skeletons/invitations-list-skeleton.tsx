import { TableBody, TableRow } from "@astryxdesign/core/Table";
import { InvitationsListItemSkeleton } from "./invitations-list-item-skeleton";
import type { InvitationsSkeletonProps } from "./invitations-skeleton";

const InvitationsListSkeleton = ({ rows = 5 }: InvitationsSkeletonProps) => (
  <TableBody>
    {Array.from({ length: rows }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: just a skeleton
      <TableRow key={i}>
        <InvitationsListItemSkeleton />
      </TableRow>
    ))}
  </TableBody>
);

export { InvitationsListSkeleton };
