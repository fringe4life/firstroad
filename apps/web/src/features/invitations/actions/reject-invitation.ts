"use server";

import { orm } from "@firstroad/db";
import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { minLength, object, pipe, string } from "valibot";
import { auth } from "@/lib/auth";
import { actionClient } from "@/lib/safe-action";
import { homePath } from "@/path";
import { invalidateInvitationsForOrganization } from "@/utils/invalidate-cache";

const rejectInvitationSchema = object({
  invitationId: pipe(string(), minLength(1, "Invitation ID is required")),
});

const rejectInvitation = actionClient
  .inputSchema(rejectInvitationSchema)
  .action(async ({ parsedInput: { invitationId } }) => {
    await auth.api.rejectInvitation({
      body: { invitationId },
      headers: await headers(),
    });

    const invitation = await orm.Invitation.where({ id: invitationId })
      .select("organizationId")
      .first();
    if (invitation) {
      invalidateInvitationsForOrganization(invitation.organizationId);
    }

    refresh();
    redirect(homePath());
  });

export { rejectInvitation };
