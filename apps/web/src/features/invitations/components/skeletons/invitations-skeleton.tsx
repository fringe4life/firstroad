import { Table } from "@astryxdesign/core/Table";
import type { Rows } from "@/types";
import { InvitationsTableHeader } from "../invitations-table-header";
import { InvitationsListSkeleton } from "./invitations-list-skeleton";

export interface InvitationsSkeletonProps extends Rows {}

const InvitationsSkeleton = ({ rows = 5 }: InvitationsSkeletonProps) => (
  <Table>
    <InvitationsTableHeader />
    <InvitationsListSkeleton rows={rows} />
  </Table>
);

export { InvitationsSkeleton };
