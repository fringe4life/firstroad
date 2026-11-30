import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import {
  Layout,
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
} from "@astryxdesign/core/Layout";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { ViewTransition } from "react";
import { ClientDate } from "@/components/client-date";
import { TICKET_ICONS } from "@/features/ticket/constants";
import type { TicketCardProps } from "@/features/ticket/types";
import { ticketPath } from "@/path";
import { toCurrencyFromCent } from "@/utils/currency";

const styles = stylex.create({
  card: {
    overflow: "hidden",
    position: "relative",
    width: "100%",
  },
  detail: {
    borderColor: "color-mix(in srgb, CanvasText 20%, transparent)",
    boxShadow: "0 8px 24px color-mix(in srgb, CanvasText 18%, transparent)",
  },
  hitArea: {
    "@media (min-width: 450px)": {
      display: "none",
    },
    height: "100%",
    inset: 0,
    position: "absolute",
    width: "100%",
    zIndex: 20,
  },
  owner: {
    backgroundColor: "color-mix(in srgb, CanvasText 7%, Canvas)",
    borderColor: "color-mix(in srgb, CanvasText 30%, transparent)",
  },
  titleLink: {
    minWidth: 0,
    position: "relative",
  },
});

/**
 * Base ticket card component - SSG-compatible (no user context dependencies)
 * Renders the ticket information with optional action buttons
 */
const ticketDate = (ticket: TicketCardProps["ticket"], sortKey?: string) =>
  sortKey === "deadline" ? ticket.deadline : ticket.createdAt;

const ticketTitle = (
  ticket: TicketCardProps["ticket"],
  variant: "list" | "detail",
) => {
  const heading = (
    <Heading level={4} maxLines={1}>
      {ticket.title}
    </Heading>
  );
  if (variant !== "list") {
    return heading;
  }
  return (
    <Link
      href={ticketPath(ticket.slug)}
      prefetch
      {...stylex.props(styles.titleLink)}
    >
      {heading}
      <span {...stylex.props(styles.hitArea)} />
    </Link>
  );
};

const TicketCard = ({
  ticket,
  actions,
  isOwner = false,
  sortKey,
  variant = "list",
}: TicketCardProps) => {
  const isDetail = variant === "detail";
  const dateToShow = ticketDate(ticket, sortKey);
  const titleElement = ticketTitle(ticket, variant);

  return (
    <ViewTransition
      enter="ticket-card-enter"
      exit="ticket-card-exit"
      name={`ticket-${ticket.id}`}
    >
      <Card
        data-detail={isDetail ? "true" : undefined}
        data-owner={isOwner ? "true" : undefined}
        elevation={isDetail ? "low" : "none"}
        width="100%"
        xstyle={[
          styles.card,
          isDetail ? styles.detail : undefined,
          isOwner ? styles.owner : undefined,
        ]}
      >
        <Layout
          content={
            <LayoutContent isScrollable={false}>
              <Text maxLines={isDetail ? 0 : 3} wordBreak="break-word">
                {ticket.description}
              </Text>
            </LayoutContent>
          }
          footer={
            <LayoutFooter hasDivider>
              <VStack gap={3} width="100%">
                <HStack align="center" justify="between" width="100%">
                  <Text type="supporting">
                    <ClientDate date={dateToShow} /> by {ticket.user.name}
                  </Text>
                  <Text type="supporting">
                    {toCurrencyFromCent(ticket.bounty)}
                  </Text>
                </HStack>
                {actions}
              </VStack>
            </LayoutFooter>
          }
          header={
            <LayoutHeader hasDivider>
              <HStack align="center" gap={2}>
                <span>{TICKET_ICONS[ticket.status]}</span>
                {titleElement}
              </HStack>
            </LayoutHeader>
          }
          height="auto"
        />
      </Card>
    </ViewTransition>
  );
};

export { TicketCard };
