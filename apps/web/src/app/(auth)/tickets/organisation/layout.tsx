import { VStack } from "@astryxdesign/core/VStack";

const TicketsOrganisationLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <VStack gap={8} height="100%" width="100%">
    {children}
  </VStack>
);

export default TicketsOrganisationLayout;
