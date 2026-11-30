import type {
  TicketModel,
  TicketWithUserName,
} from "@firstroad/db/client-types";
import type { Id, List, Maybe, SearchParamsProps } from "@/types";
import type { IsOwner, UserVerifiable } from "../auth/types";
import type { ResourcePermission } from "../memberships/types";
import type { OrganisationId } from "../organisation/types";

export type BaseTicket = TicketWithUserName;

export interface TicketCardProps {
  actions?: React.ReactNode;
  isOwner?: boolean;
  sortKey?: string;
  ticket: BaseTicket;
  variant?: "list" | "detail";
}

interface ByOrganisation {
  byOrganisation?: boolean;
}

export interface TicketsProps extends SearchParamsProps, ByOrganisation {
  userId?: Exclude<Maybe<string>, null>;
}

export interface TicketListProps {
  sortKey: string;
  tickets: List<TicketWithAccess>;
}

/**
 * Access control properties for a ticket.
 * Item-scoped flags (canUpdate, canDelete) live here; org-scoped canCreate
 * should be attached at a higher level (e.g. list/page context) when needed.
 */
export interface TicketAccess
  extends IsOwner,
    Pick<ResourcePermission, "canUpdate" | "canDelete"> {}

/**
 * Ticket with ownership and permission information
 */
export type TicketWithAccess = BaseTicket & TicketAccess;

export interface VerifyTicket
  extends UserVerifiable,
    Id,
    OrganisationId,
    Pick<TicketModel, "slug"> {}

/**
 * Options for addTicketsAccess when ownership/permissions are pre-computed
 */
export interface AddTicketsAccessOptions {
  /** When true, all tickets are owned by the user (skip isOwner checks) */
  allOwned?: boolean;
  /** Pre-fetched permissions map to avoid additional query */
  permissionsMap?: Map<string, ResourcePermission>;
}

interface ReferencedTicket extends Pick<BaseTicket, "slug" | "title"> {}

export interface ReferencedTicketsProps {
  referencedTickets: List<ReferencedTicket>;
}

export interface ReferencedTicketItemProps {
  referencedTicket: ReferencedTicket;
}
