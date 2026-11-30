import { addCommentsAccess } from "@/features/auth/dto/add-comments-access";
import type { User } from "@/features/auth/types";
import { Comments } from "@/features/comment/components/comments";
import type { CommentListPayload } from "@/features/comment/types";
import { getMemberPermission } from "@/features/memberships/queries/get-member-permission";
import type { PaginatedResult } from "@/features/pagination/types";
import type { List, Maybe } from "@/types";
import { toCommentListPayload } from "../utils/to-comment-list-payload";

interface CommentsWithPermissionsProps {
  listWithAttachments: List<CommentListPayload>;
  metadata: PaginatedResult<CommentListPayload>["metadata"];
  ticket: { id: string; slug: string; organizationId: string };
  user: Maybe<User>;
}

export const CommentsWithPermissions = async ({
  user,
  ticket,
  listWithAttachments,
  metadata,
}: CommentsWithPermissionsProps) => {
  const list = listWithAttachments ?? [];

  if (!user) {
    const listPayload = list.map(toCommentListPayload);
    return (
      <Comments
        canCreate={false}
        list={listPayload}
        metadata={metadata}
        ticketId={ticket.id}
        ticketSlug={ticket.slug}
      />
    );
  }

  const [permission, listWithAccess] = await Promise.all([
    getMemberPermission(user.id, ticket.organizationId, "COMMENT"),
    addCommentsAccess(list, user, ticket.organizationId),
  ]);

  const listPayload = (listWithAccess ?? []).map(toCommentListPayload);

  return (
    <Comments
      canCreate={permission?.canCreate ?? false}
      list={listPayload}
      loadMoreOrganizationId={ticket.organizationId}
      loadMoreUserId={user.id}
      metadata={metadata}
      ticketId={ticket.id}
      ticketSlug={ticket.slug}
      userId={user.id}
      userName={user.name}
    />
  );
};
