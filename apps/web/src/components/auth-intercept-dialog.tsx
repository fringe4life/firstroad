"use client";

import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Layout, LayoutContent } from "@astryxdesign/core/Layout";
import * as stylex from "@stylexjs/stylex";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

const styles = stylex.create({
  backdrop: {
    backgroundColor: "color-mix(in srgb, CanvasText 45%, transparent)",
    border: "none",
    inset: 0,
    padding: 0,
    position: "absolute",
  },
  panel: {
    maxWidth: "100%",
    position: "relative",
    width: "min(480px, 100%)",
    zIndex: 1,
  },
  root: {
    alignItems: "center",
    display: "flex",
    inset: 0,
    justifyContent: "center",
    padding: 16,
    position: "fixed",
    zIndex: 1000,
  },
});

const AuthInterceptDialog = ({
  children,
  path,
  title,
}: {
  children: ReactNode;
  path: string;
  title: string;
}) => {
  const { back } = useRouter();
  const pathname = usePathname();
  const matchesPath = pathname === path;

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      back();
    }
  };

  const handleDismiss = () => {
    handleOpenChange(false);
  };

  if (!matchesPath) {
    return null;
  }

  // Native <dialog> + useScrollLock crashes in this parallel slot
  // (`body.style.overflow` on null). Inline surface + app backdrop instead.
  return (
    <div {...stylex.props(styles.root)}>
      <button
        {...stylex.props(styles.backdrop)}
        aria-label="Close dialog"
        onClick={handleDismiss}
        type="button"
      />
      <div {...stylex.props(styles.panel)}>
        <Dialog
          isInline
          isOpen
          onOpenChange={handleOpenChange}
          purpose="info"
          width="100%"
        >
          <Layout
            content={
              <LayoutContent isScrollable={false}>{children}</LayoutContent>
            }
            header={
              <DialogHeader onOpenChange={handleOpenChange} title={title} />
            }
            height="auto"
          />
        </Dialog>
      </div>
    </div>
  );
};

export { AuthInterceptDialog };
