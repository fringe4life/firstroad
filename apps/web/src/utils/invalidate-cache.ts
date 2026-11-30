import { updateTag } from "next/cache";
import {
  attachmentsForCommentCache,
  attachmentsForTicketCache,
  commentAttachmentsCache,
  commentsCache,
  commentsForTicketCache,
  invitationsForOrganizationCache,
  organisationCache,
  organisationsForUserCache,
  ticketAttachmentsCache,
  ticketCache,
  ticketSitemapCache,
  ticketsCache,
} from "./cache-tags";

const invalidateTicketAndList = (slug: string): void => {
  updateTag(ticketsCache());
  updateTag(ticketCache(slug));
  updateTag(ticketSitemapCache());
};

const invalidateCommentsForTicket = (ticketSlug: string): void => {
  updateTag(commentsCache());
  updateTag(commentsForTicketCache(ticketSlug));
};

// Attachment invalidation (ticket and comment scoped separately)
const invalidateAttachmentsForTicket = (ticketId: string): void => {
  updateTag(ticketAttachmentsCache());
  updateTag(attachmentsForTicketCache(ticketId));
};

const invalidateAttachmentsForComment = (commentId: string): void => {
  updateTag(commentAttachmentsCache());
  updateTag(attachmentsForCommentCache(commentId));
};

const invalidateTicketAndAttachments = (
  slug: string,
  ticketId: string,
): void => {
  updateTag(ticketsCache());
  updateTag(ticketCache(slug));
  updateTag(ticketAttachmentsCache());
  updateTag(attachmentsForTicketCache(ticketId));
};

// Organisation invalidation
const invalidateOrganisationsForUser = (userId: string): void => {
  updateTag(organisationCache());
  updateTag(organisationsForUserCache(userId));
};

// Invitation invalidation
const invalidateInvitationsForOrganization = (organizationId: string): void => {
  updateTag(invitationsForOrganizationCache(organizationId));
};

export {
  invalidateAttachmentsForComment,
  invalidateAttachmentsForTicket,
  invalidateCommentsForTicket,
  invalidateInvitationsForOrganization,
  invalidateOrganisationsForUser,
  invalidateTicketAndAttachments,
  invalidateTicketAndList,
};
