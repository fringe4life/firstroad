"use client";

import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { VStack } from "@astryxdesign/core/VStack";
import { signInPath, signUpPath } from "@/path";

const SidebarSignInUpLinks = () => (
  <>
    <Divider />
    <VStack gap={2}>
      <Button
        href={signUpPath()}
        label="Sign Up"
        variant="secondary"
        width="100%"
      />
      <Button
        href={signInPath()}
        label="Sign In"
        variant="primary"
        width="100%"
      />
    </VStack>
  </>
);

export { SidebarSignInUpLinks };
