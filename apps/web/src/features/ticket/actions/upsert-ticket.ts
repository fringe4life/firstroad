"use server";

import { createSlug } from "@firstroad/utils";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { returnServerError } from "next-safe-action";
import {
  maxLength,
  minLength,
  minValue,
  object,
  optional,
  pipe,
  regex,
  string,
  toNumber,
} from "valibot";
import { optionalFilesSchema } from "@/features/attachments/schemas";
import { createAttachmentsForOwner } from "@/features/attachments/utils/attachment-dal";
import { filesWithContentType } from "@/features/attachments/utils/files-with-content-type";
import { itemWithPermissions } from "@/features/auth/dto/item-with-permissions";
import type { User } from "@/features/auth/types";
import { getMemberPermission } from "@/features/memberships/queries/get-member-permission";
import { formData } from "@/lib/form-data";
import { authedAction } from "@/lib/safe-action";
import { ticketPath, ticketsPath } from "@/path";
import { setCookieByKey } from "@/utils/cookies";
import { toCent } from "@/utils/currency";
import {
  invalidateAttachmentsForTicket,
  invalidateTicketAndList,
} from "@/utils/invalidate-cache";
import { createTicket, updateTicket } from "../dal/ticket-crud";
import { findTicket } from "../queries/find-ticket";

const upsertTicketSchema = object({
  bounty: pipe(
    string(),
    toNumber(),
    minValue(0, "Bounty must be greater than 0"),
  ),
  deadline: pipe(string(), regex(/^\d{4}-\d{2}-\d{2}$/u, "Is required")),
  description: pipe(string(), minLength(1), maxLength(1024)),
  files: optional(optionalFilesSchema),
  id: optional(pipe(string(), minLength(1))),
  title: pipe(string(), minLength(1), maxLength(191)),
});

const assertCanUpsertTicket = async (
  user: User,
  organizationId: string,
  id: string | undefined,
): Promise<void> => {
  if (id) {
    const existing = await itemWithPermissions(findTicket(id), user, "TICKET");
    if (!existing?.isOwner) {
      returnServerError("Ticket Not Found");
    }
    if (!existing.canUpdate) {
      returnServerError("You do not have permission to update this ticket");
    }
    return;
  }

  const permission = await getMemberPermission(
    user.id,
    organizationId,
    "TICKET",
  );
  if (!permission?.canCreate) {
    returnServerError("You do not have permission to create tickets");
  }
};

const saveTicketRecord = (
  id: string | undefined,
  organizationId: string,
  dbData: {
    bounty: number;
    deadline: string;
    description: string;
    slug: string;
    title: string;
    userId: string;
  },
) =>
  id
    ? updateTicket({
        data: dbData,
        id,
        includeUser: false,
      })
    : createTicket({
        data: { ...dbData, organizationId },
        includeUser: false,
      });

const attachTicketFiles = async (
  ticket: { id: string; organizationId: string },
  files: Parameters<typeof filesWithContentType>[0] | undefined,
): Promise<void> => {
  if (!files || files.length === 0) {
    return;
  }
  await createAttachmentsForOwner({
    files: filesWithContentType(files),
    organizationId: ticket.organizationId,
    ownerId: ticket.id,
    ownerKind: "ticket",
  });
  invalidateAttachmentsForTicket(ticket.id);
};

const finishTicketUpsert = async (
  id: string | undefined,
  slug: string,
): Promise<void> => {
  if (id) {
    await setCookieByKey("toast", "Ticket updated");
    redirect(ticketsPath());
  }
  await setCookieByKey("toast", "Ticket created");
  redirect(ticketPath(slug));
};

const upsertTicket = authedAction()
  .inputSchema(formData(upsertTicketSchema))
  .stateAction(async ({ parsedInput, ctx }) => {
    const { user } = ctx;
    const organizationId = user.activeOrganizationId;

    if (!organizationId) {
      returnServerError("User is not a member of an organisation");
    }

    const { bounty, deadline, description, files, id, title } = parsedInput;
    const slug = createSlug(title);
    await assertCanUpsertTicket(user, organizationId, id);
    const ticket = await saveTicketRecord(id, organizationId, {
      bounty: toCent(bounty),
      deadline: `${deadline}T00:00:00.000Z`,
      description,
      slug,
      title,
      userId: user.id,
    });
    await attachTicketFiles(ticket, files);
    invalidateTicketAndList(ticket.slug);
    refresh();
    await finishTicketUpsert(id, slug);
  });

export { upsertTicket };
