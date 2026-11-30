"use client";

import { IconButton } from "@astryxdesign/core/IconButton";
import { LucideArrowLeftRight } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { useAppAction } from "@/hooks/use-app-form-action";
import { setActiveOrganisation } from "../actions/set-active-organisation";
import type { SwitchOrgButtonProps } from "../types";

const SwitchOrgButton = ({
  organizationId,
  isActive,
}: SwitchOrgButtonProps) => {
  const { executeAsync, isPending } = useAppAction(setActiveOrganisation, {
    toast: false,
  });
  const [isTransitionPending, startTransition] = useTransition();
  const [optimisticIsActive, setOptimisticIsActive] = useOptimistic(
    isActive,
    (_current, newValue: boolean) => newValue,
  );

  const handleSwitchOrg = () => {
    startTransition(async () => {
      setOptimisticIsActive(true);
      await executeAsync({ organizationId });
    });
  };

  return (
    <IconButton
      icon={<LucideArrowLeftRight />}
      isDisabled={optimisticIsActive}
      isLoading={isPending || isTransitionPending}
      label="Switch organisation"
      onClick={handleSwitchOrg}
      variant="secondary"
    />
  );
};

export { SwitchOrgButton };
