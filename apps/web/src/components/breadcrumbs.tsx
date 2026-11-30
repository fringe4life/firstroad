import {
  Breadcrumbs as AstryxBreadcrumbs,
  BreadcrumbItem,
} from "@astryxdesign/core/Breadcrumbs";
import type { Route } from "next";

interface Crumb {
  href?: Route;
  title: string;
}

interface BreadcrumbsProps<T> {
  breadcrumbs: T[];
}

const Breadcrumbs = <T extends Crumb>({ breadcrumbs }: BreadcrumbsProps<T>) => (
  <AstryxBreadcrumbs>
    {breadcrumbs.map((breadcrumb, index) => (
      <BreadcrumbItem
        href={breadcrumb.href}
        isCurrent={index === breadcrumbs.length - 1}
        key={`${breadcrumb.title}-${breadcrumb.href ?? "current"}`}
      >
        {breadcrumb.title}
      </BreadcrumbItem>
    ))}
  </AstryxBreadcrumbs>
);

export { Breadcrumbs };
