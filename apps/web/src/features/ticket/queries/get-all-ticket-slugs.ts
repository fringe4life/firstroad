import { orm } from "@firstroad/db";

const getAllTicketSlugs = async () => {
  const tickets = await orm.Ticket.select("slug", "updatedAt").all();
  return tickets.map((ticket) => ({
    slug: ticket.slug,
    updatedAt: ticket.updatedAt,
  }));
};

export { getAllTicketSlugs };
