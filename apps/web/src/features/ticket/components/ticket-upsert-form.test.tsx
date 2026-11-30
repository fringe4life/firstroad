import { expect, test } from "bun:test";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { TicketUpsertForm } from "@/features/ticket/components/ticket-upsert-form";

const renderForm = async (ticket?: {
  bounty: number;
  deadline: string;
  description: string;
  id: string;
  title: string;
}) => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await act(() => {
    root.render(<TicketUpsertForm ticket={ticket} />);
  });
  return {
    host,
    unmount: () => {
      root.unmount();
      host.remove();
    },
  };
};

test("labels a new ticket as create", async () => {
  const view = await renderForm();
  expect(view.host.textContent).toContain("Create");
  view.unmount();
});

test("labels an existing ticket as edit and keeps its id", async () => {
  const view = await renderForm({
    bounty: 1000,
    deadline: "2026-03-01T00:00:00.000Z",
    description: "Details",
    id: "ticket-1",
    title: "Existing",
  });
  expect(view.host.textContent).toContain("Edit");
  expect(view.host.querySelector("input[name=id]")?.getAttribute("value")).toBe(
    "ticket-1",
  );
  view.unmount();
});
