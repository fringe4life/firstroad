import { Center } from "@astryxdesign/core/Center";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { Metadata } from "next";
import { CardCompact } from "@/components/card-compact";
import { homePath } from "@/path";

export const metadata: Metadata = {
  description:
    "We hit an unexpected error while processing your request. Try again or return to the home page.",
  title: "Something went wrong",
};

const ErrorPage = () => (
  <Center minHeight="100dvh" paddingInline={4} width="100%">
    <VStack maxWidth={448} width="100%">
      <CardCompact
        content={
          <VStack gap={4}>
            <Text>
              Please try again in a moment, or return to the home page.
            </Text>
            <Link hasUnderline href={homePath()}>
              Go back home
            </Link>
          </VStack>
        }
        description="We hit an unexpected error while processing your request."
        title="Something went wrong"
      />
    </VStack>
  </Center>
);

export default ErrorPage;
