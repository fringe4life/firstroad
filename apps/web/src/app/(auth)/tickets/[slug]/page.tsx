import { VStack } from "@astryxdesign/core/VStack";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { createTicketAttachment } from "@/features/attachments/actions/create-attachment";
import { deleteTicketAttachment } from "@/features/attachments/actions/delete-attachment";
import { Attachments } from "@/features/attachments/components/attachments";
import { AttachmentsSkeleton } from "@/features/attachments/components/skeletons/attachments-skeleton";
import { presignAttachments } from "@/features/attachments/utils/presign-attachments";
import { HasAuthSuspense } from "@/features/auth/components/has-auth";
import { isOwner } from "@/features/auth/utils/owner";
import { CommentsWithPermissions } from "@/features/comment/components/comments-with-permissions";
import { CommentFormSkeleton } from "@/features/comment/components/skeletons/comment-form-skeleton";
import { CommentListSkeleton } from "@/features/comment/components/skeletons/comment-list-skeleton";
import { getCommentsByTicketSlug } from "@/features/comment/dal/get-comments";
import { getAttachmentsByComment } from "@/features/comment/queries/get-attachments-by-comment";
import { ReferencedTickets } from "@/features/ticket/components/referenced-tickets-list";
import { TicketActionBarSkeleton } from "@/features/ticket/components/skeletons/ticket-action-bar-skeleton";
import { TicketDetailActions } from "@/features/ticket/components/ticket-detail-actions";
import { TicketDetailView } from "@/features/ticket/components/ticket-detail-view";
import { TICKET_NOT_FOUND } from "@/features/ticket/constants";
import { getAttachmentsByTicket } from "@/features/ticket/queries/get-attachments-by-ticket";
import {
  getTicketBySlug,
  getTicketWithReferencesBySlug,
} from "@/features/ticket/queries/get-ticket";
import { ticketsPath } from "@/path";

export const instant = false;

// export const generateStaticParams = async () => await getAllTicketSlugs();

export const generateMetadata = async ({
  params,
}: PageProps<"/tickets/[slug]">): Promise<Metadata> => {
  const { slug } = await params;
  const ticket = await getTicketBySlug(slug);

  if (!ticket) {
    return TICKET_NOT_FOUND;
  }

  const { title, description } = ticket;

  return {
    description,
    title,
  };
};

const TicketDetailPage = async ({ params }: PageProps<"/tickets/[slug]">) => {
  const { slug } = await params;

  const ticketPromise = getTicketWithReferencesBySlug(slug);
  const commentsPromise = getCommentsByTicketSlug(slug, undefined, 3);

  const [ticket, { list, metadata }] = await Promise.all([
    ticketPromise,
    commentsPromise,
  ]);

  if (!ticket) {
    notFound();
  }

  const attachments = await getAttachmentsByTicket(ticket.id);
  const attachmentsWithUrls = presignAttachments(
    ticket.organizationId,
    "ticket",
    ticket.id,
    attachments,
  );

  // Preload attachments for the initial page of comments so CommentItem can render them.
  const commentAttachmentsEntries = await Promise.all(
    (list ?? []).map(async (comment) => {
      const commentAttachments = await getAttachmentsByComment(comment.id);
      const commentAttachmentsWithUrls = presignAttachments(
        ticket.organizationId,
        "comment",
        comment.id,
        commentAttachments,
      );
      return [comment.id, commentAttachmentsWithUrls] as const;
    }),
  );
  const commentAttachmentsMap = new Map(commentAttachmentsEntries);
  const listWithAttachments =
    list?.map((comment) => ({
      ...comment,
      attachments: commentAttachmentsMap.get(comment.id) ?? [],
    })) ?? list;

  const { referencedTickets, ...baseTicket } = ticket;

  return (
    <VStack gap={8} minHeight="100%">
      <Breadcrumbs
        breadcrumbs={[
          { href: ticketsPath(), title: "Tickets" },
          { title: ticket.title },
        ]}
      />
      <TicketDetailView
        actionsSlot={
          <HasAuthSuspense fallback={<TicketActionBarSkeleton />}>
            {(user) => <TicketDetailActions ticket={ticket} user={user} />}
          </HasAuthSuspense>
        }
        attachmentsSlot={
          <HasAuthSuspense fallback={<AttachmentsSkeleton />}>
            {(user) => (
              <Attachments
                attachments={attachmentsWithUrls}
                createAttachmentAction={createTicketAttachment}
                deleteAttachmentAction={deleteTicketAttachment}
                isOwner={isOwner(user, { userId: ticket.userId })}
                ownerId={ticket.id}
              />
            )}
          </HasAuthSuspense>
        }
        commentsSlot={
          <HasAuthSuspense
            fallback={
              <>
                <CommentFormSkeleton />
                <CommentListSkeleton />
              </>
            }
          >
            {(user) => (
              <CommentsWithPermissions
                listWithAttachments={listWithAttachments}
                metadata={metadata}
                ticket={ticket}
                user={user}
              />
            )}
          </HasAuthSuspense>
        }
        referencedTicketsSlot={
          <ReferencedTickets referencedTickets={referencedTickets} />
        }
        ticket={baseTicket}
      />
    </VStack>
  );
};

export default TicketDetailPage;
