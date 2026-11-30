"use client";
import { HStack } from "@astryxdesign/core/HStack";
import type { MemberRole } from "@firstroad/db/client-types";
import { LucideLogOut } from "lucide-react";
import { ConfirmDialog } from "@/components/confirm-dialog/index";
import { PendingIconButton } from "@/components/pending-icon-button";
import { useAppAction } from "@/hooks/use-app-form-action";
import { removeMember } from "../actions/remove-member";
import { MembershipsMoreMenu } from "./memberships-more-menu";

const MembershipActionButtons = ({
  currentUserEmail,
  memberEmail,
  organizationId,
  memberId,
  role,
}: {
  currentUserEmail?: string | null;
  memberEmail: string;
  organizationId: string;
  memberId: string;
  role: MemberRole;
}) => {
  const isCurrentUser = memberEmail === currentUserEmail;
  const canRemoveMember = !isCurrentUser;
  const { execute, isPending } = useAppAction(removeMember);
  const handleRemoveMember = () => {
    execute({ memberId, organizationId });
  };

  return (
    <HStack gap={2} justify="end">
      <MembershipsMoreMenu
        memberId={memberId}
        organizationId={organizationId}
        role={role}
      />
      {canRemoveMember ? (
        <ConfirmDialog
          closeOnSubmit
          description="This member will lose access to the organisation. They can rejoin only if invited again."
          onConfirm={handleRemoveMember}
          pending={isPending}
          title="Remove member"
        >
          {({ isPending: isDialogPending }) => (
            <ConfirmDialog.Trigger>
              <PendingIconButton
                disabled={isDialogPending}
                icon={<LucideLogOut />}
                label="Remove member"
                variant="destructive"
              />
            </ConfirmDialog.Trigger>
          )}
        </ConfirmDialog>
      ) : null}
    </HStack>
  );
};

export { MembershipActionButtons };
