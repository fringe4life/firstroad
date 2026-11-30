import { Button } from "@astryxdesign/core/Button";
import { Center } from "@astryxdesign/core/Center";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { Metadata } from "next";
import { signInPath } from "@/path";

export const metadata: Metadata = {
  description:
    "Your First Road password has been reset. Sign in with your new password.",
  title: "Password Reset Successful",
};

const ResetPasswordSuccessPage = () => (
  <Center paddingBlock={8} width="100%">
    <VStack align="center" gap={6} maxWidth={448}>
      <VStack align="center" gap={2}>
        <Heading level={1}>Password Reset Successful</Heading>
        <Text justify="center" type="supporting">
          Your password has been reset successfully. You can now sign in with
          your new password.
        </Text>
      </VStack>
      <Button href={signInPath()} label="Sign In" />
    </VStack>
  </Center>
);

export default ResetPasswordSuccessPage;
