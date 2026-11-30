"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { minLength, object, pipe, string } from "valibot";
import { getAdminOwnerOrRedirect } from "@/features/memberships/queries/get-admin-owner-or-redirect";
import { auth } from "@/lib/auth";
import { authedAction } from "@/lib/safe-action";
import { invalidateInvitationsForOrganization } from "@/utils/invalidate-cache";

const cancelInvitationSchema = object({
  invitationId: pipe(string(), minLength(1)),
  organizationId: pipe(string(), minLength(1)),
});

const cancelInvitation = authedAction()
  .inputSchema(cancelInvitationSchema)
  .action(async ({ parsedInput: { invitationId, organizationId } }) => {
    await getAdminOwnerOrRedirect(organizationId);

    await auth.api.cancelInvitation({
      body: { invitationId },
      headers: await headers(),
    });

    invalidateInvitationsForOrganization(organizationId);
    refresh();
    return { message: "Invitation cancelled" };
  });

export { cancelInvitation };
