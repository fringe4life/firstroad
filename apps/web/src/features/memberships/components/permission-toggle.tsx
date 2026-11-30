"use client";

import { Switch } from "@astryxdesign/core/Switch";
import { useOptimistic, useTransition } from "react";
import { useAppAction } from "@/hooks/use-app-form-action";
import { togglePermission } from "../actions/toggle-permission";
import type { PermissionAction, PermissionToggleProps } from "../types";

const permissionValueFrom = (data: unknown): boolean | undefined => {
  if (!data || typeof data !== "object" || !("permissionValue" in data)) {
    return;
  }
  const { permissionValue } = data;
  return typeof permissionValue === "boolean" ? permissionValue : undefined;
};

const PERMISSION_TOGGLE_LABEL: Record<PermissionAction, string> = {
  canCreate: "Create",
  canDelete: "Delete",
  canUpdate: "Update",
};

const PermissionToggle = ({
  memberId,
  organizationId,
  resourceType,
  action,
  permissionValue,
}: PermissionToggleProps) => {
  const { executeAsync, isPending, result } = useAppAction(togglePermission);
  const [isTransitionPending, startTransition] = useTransition();
  const confirmedValue = permissionValueFrom(result.data) ?? permissionValue;
  const [optimisticValue, setOptimisticValue] = useOptimistic(
    confirmedValue,
    (_current, nextValue: boolean) => nextValue,
  );

  const handleChange = (checked: boolean) => {
    startTransition(async () => {
      setOptimisticValue(checked);
      await executeAsync({
        action,
        memberId,
        organizationId,
        permissionValue: checked,
        resourceType,
      });
    });
  };

  return (
    <Switch
      isLabelHidden
      isLoading={isPending || isTransitionPending}
      label={`${PERMISSION_TOGGLE_LABEL[action]} ${resourceType.toLowerCase()}`}
      onChange={handleChange}
      value={optimisticValue}
    />
  );
};

export { PermissionToggle };
