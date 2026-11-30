"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { returnServerError } from "next-safe-action";
import { minLength, object, pipe, string } from "valibot";
import { auth } from "@/lib/auth";
import { authedAction } from "@/lib/safe-action";
import { selectActiveOrganisationPath } from "@/path";
import { setCookieByKey } from "@/utils/cookies";
import { invalidateOrganisationsForUser } from "@/utils/invalidate-cache";

const leaveOrganisationSchema = object({
  organizationId: pipe(string(), minLength(1)),
});

const leaveOrganisation = authedAction()
  .inputSchema(leaveOrganisationSchema)
  .action(async ({ parsedInput: { organizationId }, ctx: { user } }) => {
    try {
      await auth.api.leaveOrganization({
        body: { organizationId },
        headers: await headers(),
      });
    } catch (error) {
      unstable_rethrow(error);
      const errorMessage = error instanceof Error ? error.message : "";
      const message =
        errorMessage.includes("last member") ||
        errorMessage.includes("Cannot remove")
          ? "Cannot leave as the last member of an organization"
          : "Failed to leave organization";
      returnServerError(message);
    }

    invalidateOrganisationsForUser(user.id);
    refresh();
    await setCookieByKey("toast", "Left organization successfully");
    redirect(selectActiveOrganisationPath());
  });

export { leaveOrganisation };
