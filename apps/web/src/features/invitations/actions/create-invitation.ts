"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { email, minLength, object, picklist, pipe, string } from "valibot";
import { getAdminOwnerOrRedirect } from "@/features/memberships/queries/get-admin-owner-or-redirect";
import { auth } from "@/lib/auth";
import { formData } from "@/lib/form-data";
import { authedAction } from "@/lib/safe-action";
import { invalidateInvitationsForOrganization } from "@/utils/invalidate-cache";

const createInvitationSchema = object({
  email: pipe(string(), email()),
  organizationId: pipe(string(), minLength(1)),
  role: picklist(["member", "admin"]),
});

const createInvitation = authedAction()
  .inputSchema(formData(createInvitationSchema))
  .stateAction(
    async ({ parsedInput: { email: inviteeEmail, organizationId, role } }) => {
      await getAdminOwnerOrRedirect(organizationId);

      await auth.api.createInvitation({
        body: {
          email: inviteeEmail,
          organizationId,
          role,
        },
        headers: await headers(),
      });

      invalidateInvitationsForOrganization(organizationId);
      refresh();
      return { message: "Invitation sent" };
    },
  );

export { createInvitation };
