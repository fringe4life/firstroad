"use server";

import { headers } from "next/headers";
import { minLength, object, picklist, pipe, string } from "valibot";
import { auth } from "@/lib/auth";
import { authedAction } from "@/lib/safe-action";
import { getAdminOwnerOrRedirect } from "../queries/get-admin-owner-or-redirect";

const updateMemberRoleSchema = object({
  memberId: pipe(string(), minLength(1)),
  organizationId: pipe(string(), minLength(1)),
  role: picklist(["admin", "member"]),
});

const updateMemberRole = authedAction()
  .inputSchema(updateMemberRoleSchema)
  .action(async ({ parsedInput: { memberId, organizationId, role } }) => {
    await getAdminOwnerOrRedirect(organizationId);

    await auth.api.updateMemberRole({
      body: {
        memberId,
        organizationId,
        role,
      },
      headers: await headers(),
    });

    return { message: "Member role updated", role };
  });

export { updateMemberRole };
