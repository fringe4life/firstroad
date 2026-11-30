"use client";

import { LucideTrash } from "lucide-react";
import { ConfirmDialog } from "@/components/confirm-dialog/index";
import { PendingIconButton } from "@/components/pending-icon-button";
import { useAppAction } from "@/hooks/use-app-form-action";
import { cancelInvitation } from "../actions/cancel-invitation";

interface InvitationCancelButtonProps {
  invitationId: string;
  organizationId: string;
}

const InvitationCancelButton = ({
  organizationId,
  invitationId,
}: InvitationCancelButtonProps) => {
  const { execute, isPending } = useAppAction(cancelInvitation);
  const handleCancel = () => {
    execute({ invitationId, organizationId });
  };

  return (
    <ConfirmDialog
      closeOnSubmit
      description="Are you sure you want to cancel this invitation? The invitee will no longer be able to join using this invitation."
      onConfirm={handleCancel}
      pending={isPending}
      title="Cancel invitation"
    >
      {({ isPending: isDialogPending }) => (
        <ConfirmDialog.Trigger>
          <PendingIconButton
            disabled={isDialogPending}
            icon={<LucideTrash />}
            label="Cancel invitation"
            variant="destructive"
          />
        </ConfirmDialog.Trigger>
      )}
    </ConfirmDialog>
  );
};

export { InvitationCancelButton };
