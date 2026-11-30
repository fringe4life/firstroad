import { Table } from "@astryxdesign/core/Table";
import type { Rows } from "@/types";
import { MembershipsTableHeader } from "../memberships-table-header";
import { MembershipsListSkeleton } from "./memberships-list-skeleton";

export interface MembershipsSkeletonProps extends Rows {}

const MembershipsSkeleton = ({ rows = 5 }: MembershipsSkeletonProps) => (
  <Table>
    <MembershipsTableHeader />
    <MembershipsListSkeleton rows={rows} />
  </Table>
);

export { MembershipsSkeleton };
