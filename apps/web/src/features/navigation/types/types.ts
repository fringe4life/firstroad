import type { LucideIcon } from "lucide-react";
import type { Route } from "next";
import type { IsActive } from "@/types";

export interface NavItemElement {
  href: Route;
  icon: LucideIcon;
  seperator?: boolean;
  title: string;
}

export interface NavItemProps extends IsActive {
  item: NavItemElement;
}
