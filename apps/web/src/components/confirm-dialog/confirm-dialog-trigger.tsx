"use client";

import React from "react";
import { useConfirmDialogContext } from "./context";
import type { ClickableProps, ConfirmDialogTriggerProps } from "./types";

const ConfirmDialogTrigger = ({
  children,
  asChild = true,
}: ConfirmDialogTriggerProps) => {
  const { open, isPending } = useConfirmDialogContext();

  if (asChild && React.isValidElement(children)) {
    // Clone child and inject onClick + disabled
    return React.cloneElement(children, {
      disabled: isPending || children.props.disabled,
      isDisabled:
        isPending || children.props.isDisabled || children.props.disabled,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        children.props.onClick?.(e);
        open();
      },
    } as ClickableProps);
  }

  // Fallback: wrap in button
  return (
    <button disabled={isPending} onClick={open} type="button">
      {children}
    </button>
  );
};

export { ConfirmDialogTrigger };
