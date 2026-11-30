import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { Layout, LayoutContent, LayoutHeader } from "@astryxdesign/core/Layout";
import { CardHeaderSkeleton } from "@/components/skeletons/card-header-skeleton";
import { ChangePasswordFormSkeleton } from "./change-password-form-skeleton";

const PasswordSkeleton = () => (
  <Center width="100%">
    <Card maxWidth={480} width="100%">
      <Layout
        content={
          <LayoutContent isScrollable={false}>
            <ChangePasswordFormSkeleton />
          </LayoutContent>
        }
        header={
          <LayoutHeader hasDivider>
            <CardHeaderSkeleton />
          </LayoutHeader>
        }
        height="auto"
      />
    </Card>
  </Center>
);

export { PasswordSkeleton };
