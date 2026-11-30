import { VStack } from "@astryxdesign/core/VStack";

const AccountLayout = ({ children, tabs }: LayoutProps<"/account">) => (
  <VStack align="center" gap={8} height="100%" width="100%">
    {tabs}
    {children}
  </VStack>
);

export default AccountLayout;
