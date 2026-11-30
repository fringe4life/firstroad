"use client";

import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { HStack } from "@astryxdesign/core/HStack";
import { Layout, LayoutFooter } from "@astryxdesign/core/Layout";
import { useOptimistic, useTransition } from "react";
import { useToggle } from "@/hooks/use-toggle";
import { ConfirmDialogContext } from "./context";
import type { ConfirmDialogContextValue } from "./types";

interface ConfirmDialogProps {
  children:
    | React.ReactNode
    | ((context: ConfirmDialogContextValue) => React.ReactNode);
  closeOnSubmit?: boolean;
  description?: string;
  onConfirm: () => void;
  pending?: boolean;
  title?: string;
}

const ConfirmDialog = ({
  children,
  title = "Are you absolutely sure?",
  description = "This action cannot be undone. Make sure you understand the consequences.",
  closeOnSubmit = true,
  onConfirm,
  pending = false,
}: ConfirmDialogProps) => {
  const toggleState = useToggle(false);
  const { value: isOpen, close, onOpenChange } = toggleState;

  const [isClosing, startTransition] = useTransition();

  const [optimisticIsOpen, setOptimisticIsOpen] = useOptimistic(
    isOpen,
    (_current, newValue: boolean) => newValue,
  );

  const handleConfirm = () => {
    if (closeOnSubmit) {
      startTransition(() => {
        setOptimisticIsOpen(false);
      });
    }
    onConfirm();
  };

  const handleOpenChange = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      startTransition(() => {
        setOptimisticIsOpen(false);
      });
    }
  };

  const contextValue: ConfirmDialogContextValue = {
    ...toggleState,
    isPending: isClosing || pending,
  };

  const renderedChildren =
    typeof children === "function" ? children(contextValue) : children;

  return (
    <ConfirmDialogContext value={contextValue}>
      {renderedChildren}

      <Dialog
        isOpen={optimisticIsOpen}
        onOpenChange={handleOpenChange}
        purpose="form"
      >
        <Layout
          footer={
            <LayoutFooter hasDivider>
              <HStack gap={2} justify="end">
                <Button
                  label="Cancel"
                  onClick={close}
                  type="button"
                  variant="ghost"
                />
                <Button
                  isDisabled={pending}
                  isLoading={pending}
                  label="Confirm"
                  onClick={handleConfirm}
                  type="button"
                  variant="primary"
                />
              </HStack>
            </LayoutFooter>
          }
          header={
            <DialogHeader
              onOpenChange={handleOpenChange}
              subtitle={description}
              title={title}
            />
          }
          height="auto"
        />
      </Dialog>
    </ConfirmDialogContext>
  );
};

export { ConfirmDialog as Root };
