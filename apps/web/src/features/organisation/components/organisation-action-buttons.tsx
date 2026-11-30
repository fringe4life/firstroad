"use client";

import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { HStack } from "@astryxdesign/core/HStack";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Layout, LayoutContent } from "@astryxdesign/core/Layout";
import {
  LucideArrowUpRightFromSquare,
  LucideLogOut,
  LucidePen,
  LucideTrash,
} from "lucide-react";
import type { ReactNode } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog/index";
import { PendingIconButton } from "@/components/pending-icon-button";
import { useAppAction } from "@/hooks/use-app-form-action";
import { useToggle } from "@/hooks/use-toggle";
import { membershipsPath } from "@/path";
import { deleteOrganisation } from "../actions/delete-organisation";
import { leaveOrganisation } from "../actions/leave-organisation";
import type { OrganisationActionButtonProps } from "../types";
import { SwitchOrgButton } from "./switch-org-button";
import { UpdateOrganisationForm } from "./update-organisation-form";

const OrganisationActionButtons = ({
  organizationId,
  organizationName,
  isActive,
  isAdminOrOwner,
  limitedAccess,
}: OrganisationActionButtonProps) => {
  const { value: isOpen, open, close, onOpenChange } = useToggle(false);
  const { execute: executeDelete, isPending: isDeleting } =
    useAppAction(deleteOrganisation);
  const { execute: executeLeave, isPending: isLeaving } = useAppAction(
    leaveOrganisation,
    { toast: false },
  );
  const handleDelete = () => {
    executeDelete({ organizationId });
  };
  const handleLeave = () => {
    executeLeave({ organizationId });
  };

  let handleDeleteButton: ReactNode;
  let leaveButton: ReactNode;
  let openButton: ReactNode;
  let editButton: ReactNode;

  if (!limitedAccess && isAdminOrOwner) {
    openButton = (
      <IconButton
        href={membershipsPath(organizationId)}
        icon={<LucideArrowUpRightFromSquare />}
        label="Open organisation"
        variant="secondary"
      />
    );

    editButton = (
      <>
        <IconButton
          icon={<LucidePen />}
          label="Rename organisation"
          onClick={open}
          variant="secondary"
        />
        <Dialog isOpen={isOpen} onOpenChange={onOpenChange} purpose="form">
          <Layout
            content={
              <LayoutContent isScrollable={false}>
                <UpdateOrganisationForm
                  key={`${organizationId}-${organizationName}`}
                  onSuccess={close}
                  organizationId={organizationId}
                  organizationName={organizationName}
                />
              </LayoutContent>
            }
            header={
              <DialogHeader
                onOpenChange={onOpenChange}
                subtitle="Update the organisation name for your team."
                title="Rename organisation"
              />
            }
            height="auto"
          />
        </Dialog>
      </>
    );
    handleDeleteButton = (
      <ConfirmDialog
        closeOnSubmit
        description="This will permanently delete the organisation and all its data. This action cannot be undone."
        onConfirm={handleDelete}
        pending={isDeleting}
        title="Delete organisation"
      >
        {({ isPending }) => (
          <ConfirmDialog.Trigger>
            <PendingIconButton
              disabled={isPending}
              icon={<LucideTrash />}
              label="Delete organisation"
              variant="destructive"
            />
          </ConfirmDialog.Trigger>
        )}
      </ConfirmDialog>
    );
  }

  if (!limitedAccess) {
    leaveButton = (
      <ConfirmDialog
        closeOnSubmit
        description="You will lose access to this organisation. You can rejoin only if invited again."
        onConfirm={handleLeave}
        pending={isLeaving}
        title="Leave organisation"
      >
        {({ isPending }) => (
          <ConfirmDialog.Trigger>
            <PendingIconButton
              disabled={isPending}
              icon={<LucideLogOut />}
              label="Leave organisation"
              variant="destructive"
            />
          </ConfirmDialog.Trigger>
        )}
      </ConfirmDialog>
    );
  }

  return (
    <HStack gap={2} justify="end">
      <SwitchOrgButton isActive={isActive} organizationId={organizationId} />
      {openButton}
      {editButton}
      {leaveButton}
      {handleDeleteButton}
    </HStack>
  );
};

export { OrganisationActionButtons };
