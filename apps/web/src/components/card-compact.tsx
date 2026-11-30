import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import {
  Layout,
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
} from "@astryxdesign/core/Layout";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { ReactNode } from "react";

interface CardCompactProps {
  content: ReactNode;
  description: string;
  footer?: ReactNode;
  title: string;
}

const CardCompact = ({
  title,
  description,
  content,
  footer,
}: CardCompactProps) => (
  <Card>
    <Layout
      content={<LayoutContent isScrollable={false}>{content}</LayoutContent>}
      footer={
        footer ? <LayoutFooter hasDivider>{footer}</LayoutFooter> : undefined
      }
      header={
        <LayoutHeader hasDivider>
          <VStack gap={1}>
            <Heading level={3}>{title}</Heading>
            <Text type="supporting">{description}</Text>
          </VStack>
        </LayoutHeader>
      }
      height="auto"
    />
  </Card>
);

export { CardCompact };
