"use cache: remote";
import { Center } from "@astryxdesign/core/Center";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { CardCompact } from "@/components/card-compact";

const TicketCreateDisabledCard = async () => (
  <Center axis="horizontal" width="100%">
    <VStack maxWidth="26.25rem" width="100%">
      <CardCompact
        content={
          <Text type="supporting">
            You do not have permission to create tickets for this organisation.
            Contact an administrator to request access, or switch to an
            organisation where you have create permissions.
          </Text>
        }
        description="You currently cannot create tickets for this organisation."
        title="Ticket creation restricted"
      />
    </VStack>
  </Center>
);

export { TicketCreateDisabledCard };
