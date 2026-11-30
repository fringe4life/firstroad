"use server";

import { TicketStatus } from "@firstroad/db/client-types";
import { refresh } from "next/cache";
import { returnServerError } from "next-safe-action";
import { minLength, object, picklist, pipe, string } from "valibot";
import { itemWithPermissions } from "@/features/auth/dto/item-with-permissions";
import { authedAction } from "@/lib/safe-action";
import { invalidateTicketAndList } from "@/utils/invalidate-cache";
import { updateTicket } from "../dal/ticket-crud";
import { findTicket } from "../queries/find-ticket";

const updateStatusSchema = object({
  id: pipe(string(), minLength(1)),
  status: picklist([
    TicketStatus.OPEN,
    TicketStatus.IN_PROGRESS,
    TicketStatus.DONE,
  ]),
});

const updateStatus = authedAction()
  .inputSchema(updateStatusSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { id, status } = parsedInput;
    const ticket = await itemWithPermissions(
      findTicket(id),
      ctx.user,
      "TICKET",
    );

    if (!ticket?.isOwner) {
      returnServerError("Ticket Not Found");
    }

    if (!ticket.canUpdate) {
      returnServerError("You do not have permission to update this ticket");
    }

    await updateTicket({
      data: { status },
      id,
      includeUser: false,
    });

    invalidateTicketAndList(ticket.slug);
    refresh();
    return { message: "Status updated" };
  });

export { updateStatus };
