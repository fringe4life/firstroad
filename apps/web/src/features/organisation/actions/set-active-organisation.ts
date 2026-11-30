"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { minLength, object, pipe, string } from "valibot";
import { auth } from "@/lib/auth";
import { authedAction } from "@/lib/safe-action";
import { organisationsPath } from "@/path";
import { setCookieByKey } from "@/utils/cookies";
import { invalidateOrganisationsForUser } from "@/utils/invalidate-cache";

const setActiveOrganisationSchema = object({
  organizationId: pipe(string(), minLength(1)),
});

const setActiveOrganisation = authedAction({
  checkActiveOrganisation: false,
})
  .inputSchema(setActiveOrganisationSchema)
  .action(async ({ parsedInput: { organizationId }, ctx: { user } }) => {
    await auth.api.setActiveOrganization({
      body: { organizationId },
      headers: await headers(),
    });

    invalidateOrganisationsForUser(user.id);
    await setCookieByKey("toast", "Organisation switched");
    // refresh() re-renders this route with the request's old Cookie header, so
    // the five-minute session cache still has no active organisation.
    redirect(organisationsPath());
  });

export { setActiveOrganisation };
