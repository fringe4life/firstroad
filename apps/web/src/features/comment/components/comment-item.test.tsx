import { expect, test } from "bun:test";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { CommentItem } from "@/features/comment/components/comment-item";
import type { CommentListPayload } from "@/features/comment/types";

const comment = {
  attachments: [],
  canDelete: true,
  canUpdate: true,
  content: "Ship the fix",
  createdAt: "2026-01-01T00:00:00.000Z",
  id: "comment-1",
  updatedAt: "2026-01-01T00:00:00.000Z",
  user: { name: "" },
  userId: "user-1",
} as CommentListPayload;

const noop = () => undefined;

const renderItem = async (userId?: string) => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await act(() => {
    root.render(
      <CommentItem
        comment={userId ? { ...comment, user: { name: "Ada" } } : comment}
        onAttachmentCreated={noop}
        onAttachmentDeleted={noop}
        onBeginDelete={noop}
        onCommitDelete={noop}
        onEdit={noop}
        userId={userId}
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

test("names an anonymous author and hides owner actions", async () => {
  const view = await renderItem();
  expect(view.host.textContent).toContain("Anonymous");
  expect(view.host.textContent).toContain("Ship the fix");
  expect(view.host.querySelector("button")).toBeNull();
  view.unmount();
});

test("shows owner actions for the author", async () => {
  const view = await renderItem("user-1");
  expect(view.host.textContent).toContain("Ada");
  expect(view.host.querySelector("button")).not.toBeNull();
  view.unmount();
});
