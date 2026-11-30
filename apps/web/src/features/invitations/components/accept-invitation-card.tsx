"use client";

import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { useAppAction } from "@/hooks/use-app-form-action";
import { acceptInvitation } from "../actions/accept-invitation";
import { rejectInvitation } from "../actions/reject-invitation";
import type { InvitationDetails } from "../queries/get-invitation";

interface AcceptInvitationCardProps {
  invitation: InvitationDetails;
}

const AcceptInvitationCard = ({ invitation }: AcceptInvitationCardProps) => {
  const accept = useAppAction(acceptInvitation);
  const reject = useAppAction(rejectInvitation);
  const isPending = accept.isPending || reject.isPending;
  const handleAccept = () => {
    accept.execute({ invitationId: invitation.id });
  };
  const handleReject = () => {
    reject.execute({ invitationId: invitation.id });
  };
  const serverError = [
    accept.result.serverError,
    reject.result.serverError,
  ].find((error): error is string => typeof error === "string");

  const isExpired = new Date(invitation.expiresAt) < new Date();

  if (isExpired) {
    return (
      <VStack align="center" gap={4}>
        <Text display="block" justify="center" type="supporting">
          This invitation has expired. Please contact the organisation
          administrator for a new invitation.
        </Text>
      </VStack>
    );
  }

  if (invitation.status !== "pending") {
    return (
      <VStack align="center" gap={4}>
        <Text display="block" justify="center" type="supporting">
          This invitation has already been {invitation.status}.
        </Text>
      </VStack>
    );
  }

  return (
    <VStack gap={6}>
      <VStack align="center" gap={2}>
        <Text display="block" justify="center" type="supporting">
          You have been invited to join{" "}
          <Text weight="semibold">{invitation.organizationName}</Text> as a{" "}
          <Text weight="semibold">{invitation.role}</Text>.
        </Text>
        {!!invitation.inviterName && (
          <Text display="block" justify="center" type="supporting">
            Invited by: {invitation.inviterName}
          </Text>
        )}
      </VStack>

      <VStack gap={3}>
        <HStack gap={3} justify="center">
          <Button
            isDisabled={isPending}
            isLoading={accept.isPending}
            label="Accept Invitation"
            onClick={handleAccept}
            type="button"
          />
          <Button
            isDisabled={isPending}
            isLoading={reject.isPending}
            label="Decline"
            onClick={handleReject}
            type="button"
            variant="destructive"
          />
        </HStack>
        {serverError ? <Text type="supporting">{serverError}</Text> : null}
      </VStack>
    </VStack>
  );
};

export { AcceptInvitationCard };
