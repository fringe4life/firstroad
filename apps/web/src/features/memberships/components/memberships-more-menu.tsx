"use client";

import { MoreMenu } from "@astryxdesign/core/MoreMenu";
import { MemberRole } from "@firstroad/db/client-types";
import { LucideUserCog } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { useAppAction } from "@/hooks/use-app-form-action";
import { updateMemberRole } from "../actions/update-member-role";
import type { MembershipsMoreMenuProps } from "../types";

const roleFrom = (data: unknown): MemberRole | undefined => {
  if (!data || typeof data !== "object" || !("role" in data)) {
    return;
  }
  const { role } = data;
  if (
    role === MemberRole.admin ||
    role === MemberRole.member ||
    role === MemberRole.owner
  ) {
    return role;
  }
};

const MembershipsMoreMenu = ({
  organizationId,
  memberId,
  role,
}: MembershipsMoreMenuProps) => {
  const { executeAsync, isPending, result } = useAppAction(updateMemberRole);
  const [isTransitionPending, startTransition] = useTransition();
  const confirmedRole = roleFrom(result.data) ?? role;
  const [optimisticRole, setOptimisticRole] = useOptimistic(
    confirmedRole,
    (_current, nextRole: MemberRole) => nextRole,
  );

  const isOwner = optimisticRole === MemberRole.owner;
  const isBusy = isPending || isTransitionPending;

  const handleRoleChange = (nextRole: MemberRole) => {
    if (nextRole === optimisticRole) {
      return;
    }

    startTransition(async () => {
      setOptimisticRole(nextRole);
      await executeAsync({
        memberId,
        organizationId,
        role: nextRole,
      });
    });
  };

  return (
    <MoreMenu
      icon={<LucideUserCog />}
      isDisabled={isBusy}
      items={[
        {
          isDisabled: isOwner,
          label: "Admin",
          onClick: () => {
            handleRoleChange(MemberRole.admin);
          },
        },
        {
          isDisabled: isOwner,
          label: "Member",
          onClick: () => {
            handleRoleChange(MemberRole.member);
          },
        },
      ]}
      label="Change member role"
      variant="secondary"
    />
  );
};

export { MembershipsMoreMenu };
