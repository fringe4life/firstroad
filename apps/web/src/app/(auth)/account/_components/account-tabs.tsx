"use client";

import { Tab, TabList } from "@astryxdesign/core/TabList";
import { usePathname } from "next/navigation";
import { accountPasswordPath, accountProfilePath } from "@/path";

const ignoreTabChange = (_value: string) => undefined;

const AccountTabs = () => {
  const pathname = usePathname();
  const value = pathname.split("/").at(-1) ?? "profile";

  return (
    <TabList onChange={ignoreTabChange} value={value}>
      <Tab href={accountProfilePath()} label="Profile" value="profile" />
      <Tab href={accountPasswordPath()} label="Password" value="password" />
    </TabList>
  );
};

export { AccountTabs };
