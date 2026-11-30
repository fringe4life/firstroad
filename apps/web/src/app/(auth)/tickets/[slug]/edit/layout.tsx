import { VStack } from "@astryxdesign/core/VStack";

export const instant = false;

const TicketEditLayout = ({ children }: { children: React.ReactNode }) => (
  <VStack gap={4} height="100%">
    {children}
  </VStack>
);

export default TicketEditLayout;
