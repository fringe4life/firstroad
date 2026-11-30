"use server";

import { orm } from "@firstroad/db";
import { refresh } from "next/cache";
import { returnServerError } from "next-safe-action";
import { object, string } from "valibot";
import { itemWithOwnership } from "@/features/auth/dto/item-with-ownership";
import { authedAction } from "@/lib/safe-action";
import { invalidateCommentsForTicket } from "@/utils/invalidate-cache";
import { requireIncluded } from "@/utils/require-included";
import { deleteCommentRecord } from "../dal/comment-crud";

const deleteCommentSchema = object({
  commentId: string(),
});

const deleteComment = authedAction()
  .inputSchema(deleteCommentSchema)
  .action(async ({ parsedInput: { commentId }, ctx: { user } }) => {
    const commentWithOwnership = await itemWithOwnership(
      orm.Comment.where({ id: commentId })
        .include("ticket", (ticket) => ticket.select("slug"))
        .first(),
      user,
    );
    if (!commentWithOwnership?.isOwner) {
      returnServerError("Comment not found");
    }

    await deleteCommentRecord(commentId);

    invalidateCommentsForTicket(
      requireIncluded(commentWithOwnership.ticket, "ticket").slug,
    );
    refresh();

    return { message: "Comment deleted successfully" };
  });

export { deleteComment };
