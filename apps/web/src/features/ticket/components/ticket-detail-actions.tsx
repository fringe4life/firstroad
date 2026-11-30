import type { User } from "@/features/auth/types";
import { isOwner } from "@/features/auth/utils/owner";
import { getMemberPermission } from "@/features/memberships/queries/get-member-permission";
import { TicketActions } from "@/features/ticket/components/ticket-actions";
import type { BaseTicket } from "@/features/ticket/types";
import type { Maybe } from "@/types";

interface TicketDetailActionsProps {
  ticket: Pick<
    BaseTicket,
    "userId" | "slug" | "id" | "status" | "organizationId"
  >;
  user: Maybe<User>;
}

const TicketDetailActions = async ({
  user,
  ticket,
}: TicketDetailActionsProps) => {
  if (!(user && isOwner(user, { userId: ticket.userId }))) {
    return null;
  }

  const permission = await getMemberPermission(
    user.id,
    ticket.organizationId,
    "TICKET",
  );

  return (
    <TicketActions
      canDelete={permission?.canDelete ?? false}
      canUpdate={permission?.canUpdate ?? false}
      isOwner={true}
      ticket={{ id: ticket.id, slug: ticket.slug, status: ticket.status }}
    />
  );
};

export { TicketDetailActions };
