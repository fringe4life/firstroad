"use client";

import { AppShell } from "@astryxdesign/core/AppShell";
import type { ReactNode } from "react";

// PROTOTYPE (https://github.com/fringe4life/firstroad/issues/73):
// persistent frame on Astryx AppShell. Hover-expand rail, nav-scroll, and
// circle-wipe theme transitions stay out until a later pass.

const AppFrame = ({
  children,
  mobileNav,
  sideNav,
  topNav,
}: {
  children: ReactNode;
  mobileNav: ReactNode;
  sideNav: ReactNode;
  topNav: ReactNode;
}) => (
  <AppShell
    contentPadding={4}
    height="fill"
    mobileNav={{
      breakpoint: "md",
      content: mobileNav,
    }}
    sideNav={sideNav}
    topNav={topNav}
    variant="section"
  >
    {children}
  </AppShell>
);

export { AppFrame };
