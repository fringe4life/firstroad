import type { User } from "@/features/auth/types";
import type { Maybe } from "@/types";
import { getMemberPermission } from "../queries/get-member-permission";
import type { ResourcePermission, ResourceType } from "../types";

/**
 * Check if user can create a resource in an organization (async - requires DB lookup).
 */
const canCreate = async (
  user: Maybe<User>,
  organizationId: string,
  resourceType: ResourceType,
): Promise<boolean> => {
  if (!user) {
    return false;
  }
  const permission = await getMemberPermission(
    user.id,
    organizationId,
    resourceType,
  );
  return permission?.canCreate ?? false;
};

/**
 * Sync check for delete when permission is pre-fetched.
 */
const canDeleteWithPermission = (
  owner: boolean,
  permission: Maybe<ResourcePermission>,
): boolean => Boolean(owner && permission?.canDelete);

/**
 * Sync check for update when permission is pre-fetched.
 */
const canUpdateWithPermission = (
  owner: boolean,
  permission: Maybe<ResourcePermission>,
): boolean => Boolean(owner && permission?.canUpdate);

export { canCreate, canDeleteWithPermission, canUpdateWithPermission };
