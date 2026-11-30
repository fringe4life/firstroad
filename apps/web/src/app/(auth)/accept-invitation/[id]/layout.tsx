import { Center } from "@astryxdesign/core/Center";

export const instant = false;

const AcceptInvitationLayout = ({
  children,
}: LayoutProps<"/accept-invitation/[id]">) => (
  <Center minHeight="100dvh" width="100%">
    {children}
  </Center>
);

export default AcceptInvitationLayout;
