"use client";

import { SideNavSection } from "@astryxdesign/core/SideNav";
import { usePathname } from "next/navigation";
import { navItems } from "@/features/navigation/components/constants";
import { NavItem } from "./nav-item";

const TICKET_ITEM_COUNT = 3;

const NavItems = () => {
  const pathname = usePathname();
  const ticketItems = navItems.slice(0, TICKET_ITEM_COUNT);
  const accountItems = navItems.slice(TICKET_ITEM_COUNT);

  return (
    <>
      <SideNavSection isHeaderHidden title="Tickets">
        {ticketItems.map((item) => {
          const isActive = pathname === item.href;
          return <NavItem isActive={isActive} item={item} key={item.title} />;
        })}
      </SideNavSection>
      <SideNavSection title="Account">
        {accountItems.map((item) => {
          const isAccountItem = item.href.startsWith("/account");
          const isActive = isAccountItem
            ? pathname.startsWith("/account")
            : pathname === item.href;
          return <NavItem isActive={isActive} item={item} key={item.title} />;
        })}
      </SideNavSection>
    </>
  );
};

export { NavItems };
