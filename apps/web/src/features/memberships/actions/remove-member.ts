"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import { returnServerError } from "next-safe-action";
import { minLength, object, pipe, string } from "valibot";
import { auth } from "@/lib/auth";
import { authedAction } from "@/lib/safe-action";
import { invalidateOrganisationsForUser } from "@/utils/invalidate-cache";
import { getAdminOwnerOrRedirect } from "../queries/get-admin-owner-or-redirect";

const removeMemberSchema = object({
  memberId: pipe(string(), minLength(1)),
  organizationId: pipe(string(), minLength(1)),
});

const removeMember = authedAction()
  .inputSchema(removeMemberSchema)
  .action(async ({ parsedInput: { memberId, organizationId } }) => {
    const { user } = await getAdminOwnerOrRedirect(organizationId);

    try {
      await auth.api.removeMember({
        body: {
          memberIdOrEmail: memberId,
          organizationId,
        },
        headers: await headers(),
      });
    } catch (error) {
      unstable_rethrow(error);
      const errorMessage = error instanceof Error ? error.message : "";
      const message =
        errorMessage.includes("last member") ||
        errorMessage.includes("Cannot remove")
          ? "Cannot remove the last member from an organization"
          : "Failed to remove member";
      returnServerError(message);
    }

    invalidateOrganisationsForUser(user.id);
    refresh();
    return { message: "Member removed successfully" };
  });

export { removeMember };
