"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { minLength, object, pipe, string } from "valibot";
import { isAdminOrOwner } from "@/features/organisation/utils/admin";
import { auth } from "@/lib/auth";
import { actionClient } from "@/lib/safe-action";
import { organisationPath, organisationsPath } from "@/path";
import {
  invalidateInvitationsForOrganization,
  invalidateOrganisationsForUser,
} from "@/utils/invalidate-cache";

const acceptInvitationSchema = object({
  invitationId: pipe(string(), minLength(1, "Invitation ID is required")),
});

const acceptInvitation = actionClient
  .inputSchema(acceptInvitationSchema)
  .action(async ({ parsedInput: { invitationId } }) => {
    const data = await auth.api.acceptInvitation({
      body: { invitationId },
      headers: await headers(),
    });

    if (data?.member) {
      invalidateInvitationsForOrganization(data.member.organizationId);
      invalidateOrganisationsForUser(data.member.userId);
    }

    refresh();

    if (data?.member?.organizationId && isAdminOrOwner(data.member)) {
      redirect(organisationPath(data.member.organizationId));
    }

    redirect(organisationsPath());
  });

export { acceptInvitation };
