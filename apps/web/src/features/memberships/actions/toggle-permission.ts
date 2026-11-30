"use server";

import { orm } from "@firstroad/db";
import { boolean, minLength, object, picklist, pipe, string } from "valibot";
import { authedAction } from "@/lib/safe-action";
import { getAdminOwnerOrRedirect } from "../queries/get-admin-owner-or-redirect";

const togglePermissionSchema = object({
  action: picklist(["canCreate", "canUpdate", "canDelete"] as const),
  memberId: pipe(string(), minLength(1)),
  organizationId: pipe(string(), minLength(1)),
  permissionValue: boolean(),
  resourceType: picklist(["TICKET", "COMMENT"] as const),
});

const togglePermission = authedAction()
  .inputSchema(togglePermissionSchema)
  .action(async ({ parsedInput }) => {
    const { action, memberId, organizationId, permissionValue, resourceType } =
      parsedInput;

    await getAdminOwnerOrRedirect(organizationId);

    await orm.MemberPermission.upsert({
      conflictOn: { memberId, resourceType },
      create: {
        canCreate: action === "canCreate" ? permissionValue : true,
        canDelete: action === "canDelete" ? permissionValue : true,
        canUpdate: action === "canUpdate" ? permissionValue : true,
        memberId,
        resourceType,
      },
      update: {
        [action]: permissionValue,
      },
    });

    return { message: "Permission updated", permissionValue };
  });

export { togglePermission };
