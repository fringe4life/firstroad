"use client";

import { Tab, TabList } from "@astryxdesign/core/TabList";
import { useParams, usePathname } from "next/navigation";
import { invitationsPath, membershipsPath } from "@/path";

const ignoreTabChange = (_value: string) => undefined;

const AdminTabs = () => {
  const pathname = usePathname();
  const params = useParams();
  const organizationId = params.id as string;
  const value = pathname.split("/").at(-1) ?? "memberships";

  return (
    <TabList onChange={ignoreTabChange} value={value}>
      <Tab
        href={membershipsPath(organizationId)}
        label="Members"
        value="memberships"
      />
      <Tab
        href={invitationsPath(organizationId)}
        label="Invitations"
        value="invitations"
      />
    </TabList>
  );
};

export { AdminTabs };
