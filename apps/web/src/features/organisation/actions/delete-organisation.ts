"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import { returnServerError } from "next-safe-action";
import { minLength, object, pipe, string } from "valibot";
import { getAdminOwnerOrRedirect } from "@/features/memberships/queries/get-admin-owner-or-redirect";
import { auth } from "@/lib/auth";
import { authedAction } from "@/lib/safe-action";
import { invalidateOrganisationsForUser } from "@/utils/invalidate-cache";

const deleteOrganisationSchema = object({
  organizationId: pipe(string(), minLength(1)),
});

const deleteOrganisation = authedAction()
  .inputSchema(deleteOrganisationSchema)
  .action(async ({ parsedInput: { organizationId } }) => {
    const { user } = await getAdminOwnerOrRedirect(organizationId);

    try {
      await auth.api.deleteOrganization({
        body: { organizationId },
        headers: await headers(),
      });
    } catch (error) {
      unstable_rethrow(error);
      returnServerError("Failed to delete organization");
    }

    invalidateOrganisationsForUser(user.id);
    refresh();
    return { message: "Organization deleted" };
  });

export { deleteOrganisation };
