"use client";

import { Button } from "@astryxdesign/core/Button";
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@astryxdesign/core/DropdownMenu";
import { HStack } from "@astryxdesign/core/HStack";
import type { TicketStatus } from "@firstroad/db/client-types";
import { LucidePencil, Trash2 } from "lucide-react";
import { useCallback } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog/index";
import { deleteTicket } from "@/features/ticket/actions/delete-ticket";
import { TICKET_STATUS_LABELS } from "@/features/ticket/constants";
import type { TicketAccess } from "@/features/ticket/types";
import { useStatusChange } from "@/features/ticket/utils/status-change-with-toast";
import { useAppAction } from "@/hooks/use-app-form-action";
import { ticketEditPath } from "@/path";

interface TicketActionsProps extends TicketAccess {
  ticket: { id: string; slug: string; status: TicketStatus };
}

const TicketActions = ({
  ticket,
  isOwner,
  canUpdate,
  canDelete,
}: TicketActionsProps) => {
  const handleStatusChange = useStatusChange(ticket.id);
  const { execute, isPending } = useAppAction(deleteTicket, { toast: false });
  const confirmDelete = useCallback(() => {
    execute({ id: ticket.id });
  }, [execute, ticket.id]);

  if (!(isOwner && (canUpdate || canDelete))) {
    return null;
  }

  return (
    <HStack gap={2} width="100%">
      {canUpdate ? (
        <Button
          href={ticketEditPath(ticket.slug)}
          icon={<LucidePencil />}
          label="Edit"
          size="sm"
          variant="secondary"
          width="100%"
        />
      ) : null}
      {canUpdate ? (
        <DropdownMenu
          button={{
            label: "Status",
            size: "sm",
            variant: "secondary",
            width: "100%",
          }}
        >
          <DropdownMenuRadioGroup
            label="Ticket status"
            onChange={handleStatusChange}
            value={ticket.status}
          >
            {(Object.keys(TICKET_STATUS_LABELS) as TicketStatus[]).map(
              (state) => (
                <DropdownMenuRadioItem
                  key={state}
                  label={TICKET_STATUS_LABELS[state]}
                  value={state}
                />
              ),
            )}
          </DropdownMenuRadioGroup>
        </DropdownMenu>
      ) : null}
      {canDelete ? (
        <ConfirmDialog onConfirm={confirmDelete} pending={isPending}>
          <ConfirmDialog.Trigger>
            <Button
              icon={<Trash2 />}
              label="Delete"
              size="sm"
              variant="destructive"
              width="100%"
            />
          </ConfirmDialog.Trigger>
        </ConfirmDialog>
      ) : null}
    </HStack>
  );
};

export { TicketActions };
