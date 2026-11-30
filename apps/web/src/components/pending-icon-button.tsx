"use client";

import type { ButtonSize, ButtonVariant } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import type { ReactNode } from "react";

interface PendingIconButtonProps {
  disabled?: boolean;
  icon: ReactNode;
  isDisabled?: boolean;
  label?: string;
  loader?: ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  size?: ButtonSize;
  variant?: ButtonVariant;
}

const PendingIconButton = ({
  icon,
  loader: _loader,
  disabled,
  isDisabled,
  label = "Action",
  size,
  variant = "ghost",
  ...buttonProps
}: PendingIconButtonProps) => {
  const pending = Boolean(disabled ?? isDisabled);

  return (
    <IconButton
      icon={icon}
      isDisabled={pending}
      isLoading={pending}
      label={label}
      size={size}
      variant={variant}
      {...buttonProps}
    />
  );
};

export { PendingIconButton };
