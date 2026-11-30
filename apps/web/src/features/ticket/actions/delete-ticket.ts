"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { returnServerError } from "next-safe-action";
import { minLength, object, pipe, string } from "valibot";
import { itemWithPermissions } from "@/features/auth/dto/item-with-permissions";
import { authedAction } from "@/lib/safe-action";
import { ticketsPath } from "@/path";
import { setCookieByKey } from "@/utils/cookies";
import {
  invalidateCommentsForTicket,
  invalidateTicketAndList,
} from "@/utils/invalidate-cache";
import { deleteTicketRecord } from "../dal/ticket-crud";
import { findTicket } from "../queries/find-ticket";

const deleteTicketSchema = object({
  id: pipe(string(), minLength(1)),
});

const deleteTicket = authedAction()
  .inputSchema(deleteTicketSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { id } = parsedInput;
    const ticket = await itemWithPermissions(
      findTicket(id),
      ctx.user,
      "TICKET",
    );

    if (!ticket?.isOwner) {
      returnServerError("Ticket Not Found");
    }

    if (!ticket.canDelete) {
      returnServerError("You do not have permission to delete this ticket");
    }

    await deleteTicketRecord(id);
    invalidateTicketAndList(ticket.slug);
    invalidateCommentsForTicket(ticket.slug);
    refresh();
    await setCookieByKey("toast", "Ticket deleted");
    redirect(ticketsPath());
  });

export { deleteTicket };
