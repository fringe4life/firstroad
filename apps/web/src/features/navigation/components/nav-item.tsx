import { SideNavItem } from "@astryxdesign/core/SideNav";
import type { NavItemProps } from "../types/types";

const NavItem = ({ item, isActive }: NavItemProps) => (
  <SideNavItem
    href={item.href}
    icon={item.icon}
    isSelected={isActive}
    label={item.title}
  />
);

export { NavItem };
