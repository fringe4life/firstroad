import { MobileNav } from "@astryxdesign/core/MobileNav";
import { SideNav } from "@astryxdesign/core/SideNav";
import { Suspend } from "@/components/suspend";
import { NavItems } from "@/features/navigation/components/nav-items";
import { SidebarMobileContent } from "./sidebar-mobile-content";
import { SidebarSkeleton } from "./skeletons/sidebar-skeleton";

const Sidebar = () => (
  <SideNav>
    <Suspend fallback={<SidebarSkeleton />}>
      <NavItems />
    </Suspend>
  </SideNav>
);

const MobileSidebar = () => (
  <MobileNav header="FirstTicket" side="start">
    <SidebarMobileContent />
  </MobileNav>
);

export { MobileSidebar, Sidebar };
