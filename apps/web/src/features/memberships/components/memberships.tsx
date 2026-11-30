import { Table } from "@astryxdesign/core/Table";
import { getUser } from "@/features/auth/queries/get-user";
import { MembershipList } from "@/features/memberships/components/membership-list";
import { getMembershipsById } from "@/features/memberships/queries/get-memberships-by-id";
import type { MemberShipProps } from "../types";
import { MembershipsTableHeader } from "./memberships-table-header";

const Memberships = async ({ organizationId }: MemberShipProps) => {
  const [members, { user }] = await Promise.all([
    getMembershipsById(organizationId),
    getUser(),
  ]);
  const currentUserEmail = user?.email ?? null;

  return (
    <Table verticalAlign="top">
      <MembershipsTableHeader />
      <MembershipList
        currentUserEmail={currentUserEmail}
        emptyStateMessage="No members found"
        errorStateMessage="Failed to fetch members"
        members={members}
        organizationId={organizationId}
      />
    </Table>
  );
};

export { Memberships };
