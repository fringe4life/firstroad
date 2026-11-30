"use client";

import { TicketStatus } from "@firstroad/db/client-types";
import { updateStatus } from "@/features/ticket/actions/update-status";
import { useAppAction } from "@/hooks/use-app-form-action";

const isTicketStatus = (value: string): value is TicketStatus =>
  value === TicketStatus.OPEN ||
  value === TicketStatus.IN_PROGRESS ||
  value === TicketStatus.DONE;

const useStatusChange = (ticketId: string) => {
  const { execute } = useAppAction(updateStatus);
  return (value: string) => {
    if (!isTicketStatus(value)) {
      return;
    }
    execute({ id: ticketId, status: value });
  };
};

export { useStatusChange };
