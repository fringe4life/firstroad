"use server";

import { createSlug } from "@firstroad/utils";
import { refresh } from "next/cache";
import { headers } from "next/headers";
import { maxLength, minLength, object, pipe, string, trim } from "valibot";
import { auth } from "@/lib/auth";
import { formData } from "@/lib/form-data";
import { authedAction } from "@/lib/safe-action";
import { setCookieByKey } from "@/utils/cookies";
import { invalidateOrganisationsForUser } from "@/utils/invalidate-cache";

const updateOrganisationSchema = object({
  name: pipe(string(), minLength(6), maxLength(191)),
  organizationId: pipe(string(), trim(), minLength(1)),
});

const updateOrganisation = authedAction({ checkOrganistation: false })
  .inputSchema(formData(updateOrganisationSchema))
  .stateAction(
    async ({ parsedInput: { name, organizationId }, ctx: { user } }) => {
      await auth.api.updateOrganization({
        body: {
          data: {
            name,
            slug: createSlug(name),
          },
          organizationId,
        },
        headers: await headers(),
      });

      invalidateOrganisationsForUser(user.id);
      refresh();
      await setCookieByKey("toast", "Organisation updated");
      return { message: "Organisation updated" };
    },
  );

export { updateOrganisation };
