import { orm } from "@firstroad/db";
import { requireIncluded } from "@/utils/require-included";

const commentsWithUser = () =>
  orm.Comment.include("user", (user) => user.select("name"));

const getCommentsList = async ({
  ticketSlug,
  cursor,
  take,
}: {
  ticketSlug: string;
  cursor?: string;
  take: number;
}) => {
  const ticket = await orm.Ticket.where({ slug: ticketSlug })
    .select("id")
    .first();
  if (!ticket) {
    return [];
  }

  const query = commentsWithUser()
    .select("id", "content", "createdAt", "updatedAt", "userId")
    .where({ ticketId: ticket.id })
    .orderBy((comment) => comment.id.desc());

  const comments = cursor
    ? await query
        .cursor({ id: cursor })
        .limit(take + 1)
        .all()
    : await query.limit(take + 1).all();

  return comments.map((comment) => ({
    ...comment,
    user: requireIncluded(comment.user, "user"),
  }));
};

export { getCommentsList };
