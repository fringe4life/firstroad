"use client";

import { Center } from "@astryxdesign/core/Center";
import { Spinner } from "@astryxdesign/core/Spinner";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { useEffect } from "react";
import { Suspend } from "@/components/suspend";
import { signOut } from "@/features/auth/actions/signout";

const SignOutLogic = () => {
  useEffect(() => {
    void signOut({});
  }, []);

  return null;
};

const SignOutFallback = () => (
  <Center height="100dvh">
    <VStack align="center" gap={4}>
      <Spinner size="lg" />
      <Text type="supporting">Signing out…</Text>
    </VStack>
  </Center>
);

const SignOutContent = () => (
  <Suspend fallback={<SignOutFallback />} reducedMotion="keep">
    <SignOutLogic />
  </Suspend>
);

export { SignOutContent };
