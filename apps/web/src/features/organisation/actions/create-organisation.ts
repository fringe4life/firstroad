"use server";

import { createSlug } from "@firstroad/utils";
import { headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { returnServerError } from "next-safe-action";
import { maxLength, minLength, object, pipe, string } from "valibot";
import { auth } from "@/lib/auth";
import { formData } from "@/lib/form-data";
import { authedAction } from "@/lib/safe-action";
import { selectActiveOrganisationPath, ticketsPath } from "@/path";
import { setCookieByKey } from "@/utils/cookies";
import { invalidateOrganisationsForUser } from "@/utils/invalidate-cache";

const createOrganisationSchema = object({
  name: pipe(string(), minLength(6), maxLength(191)),
});

const createOrganisation = authedAction({
  checkActiveOrganisation: false,
  checkOrganistation: false,
})
  .inputSchema(formData(createOrganisationSchema))
  .stateAction(async ({ parsedInput: { name }, ctx: { user } }) => {
    const requestHeaders = await headers();
    const organisation = await auth.api.createOrganization({
      body: {
        keepCurrentActiveOrganization: false,
        name,
        slug: createSlug(name),
      },
      headers: requestHeaders,
    });

    if (!organisation?.id) {
      returnServerError("Organisation was not created");
    }

    // createOrganization updates the session row only. setActiveOrganization
    // rewrites the session cookie, which getSession keeps for five minutes.
    let activateFailed = false;
    try {
      await auth.api.setActiveOrganization({
        body: { organizationId: organisation.id },
        headers: requestHeaders,
      });
    } catch (error) {
      unstable_rethrow(error);
      activateFailed = true;
    }

    invalidateOrganisationsForUser(user.id);
    await setCookieByKey("toast", "Organisation created");
    redirect(activateFailed ? selectActiveOrganisationPath() : ticketsPath());
  });

export { createOrganisation };
