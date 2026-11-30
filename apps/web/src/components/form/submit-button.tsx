"use client";

import type { ButtonSize, ButtonVariant } from "@astryxdesign/core/Button";
import { Button } from "@astryxdesign/core/Button";
import type { ReactNode } from "react";

interface SubmitButtonProps {
  disabled?: boolean;
  icon?: ReactNode;
  isPending: boolean;
  label?: string;
  name?: string;
  showLoader?: boolean;
  size?: ButtonSize;
  value?: string;
  variant?: ButtonVariant;
}

const SubmitButton = ({
  label = "Submit",
  icon,
  variant = "primary",
  size,
  disabled = false,
  isPending,
  name,
  showLoader = true,
  value,
}: SubmitButtonProps) => (
  <Button
    icon={icon}
    isDisabled={isPending || disabled}
    isLoading={showLoader && isPending}
    label={label}
    name={name}
    size={size}
    type="submit"
    value={value}
    variant={variant}
  />
);

export { SubmitButton };
