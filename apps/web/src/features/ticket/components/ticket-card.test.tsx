import { expect, test } from "bun:test";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { TicketCard } from "@/features/ticket/components/ticket-card";
import type { BaseTicket } from "@/features/ticket/types";

const ticket = {
  bounty: 2500,
  createdAt: "2026-01-02T00:00:00.000Z",
  deadline: "2026-02-02T00:00:00.000Z",
  description: "A broken gate",
  id: "ticket-1",
  organizationId: "org-1",
  slug: "broken-gate",
  status: "OPEN",
  title: "Broken gate",
  updatedAt: "2026-01-02T00:00:00.000Z",
  user: { name: "Ada" },
  userId: "user-1",
} satisfies BaseTicket;

const renderCard = async (variant: "list" | "detail", sortKey?: string) => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await act(() => {
    root.render(
      <TicketCard
        isOwner
        sortKey={sortKey}
        ticket={ticket}
        variant={variant}
      />,
    );
  });
  return {
    host,
    unmount: () => {
      root.unmount();
      host.remove();
    },
  };
};

test("links the title on a list card", async () => {
  const view = await renderCard("list");
  const link = view.host.querySelector("a");
  expect(link?.getAttribute("href")).toBe("/tickets/broken-gate");
  expect(view.host.textContent).toContain("Broken gate");
  expect(view.host.textContent).toContain("Ada");
  view.unmount();
});

test("does not link the title on a detail card", async () => {
  const view = await renderCard("detail", "deadline");
  expect(view.host.querySelector("a")).toBeNull();
  expect(view.host.textContent).toContain("A broken gate");
  view.unmount();
});
