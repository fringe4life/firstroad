import { Divider } from "@astryxdesign/core/Divider";
import { Heading as AstryxHeading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { ReactNode } from "react";

interface HeadingProps {
  actions?: ReactNode;
  description: string;
  title: string;
}

const Heading = ({ title, description, actions }: HeadingProps) => (
  <VStack gap={2} width="100%">
    <HStack align="center" gap={4} justify="between" width="100%">
      <VStack>
        <AstryxHeading level={2}>{title}</AstryxHeading>
        <Text type="supporting">{description}</Text>
      </VStack>
      {actions}
    </HStack>
    <Divider />
  </VStack>
);

export { Heading };
