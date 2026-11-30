import { Center } from "@astryxdesign/core/Center";
import { VStack } from "@astryxdesign/core/VStack";
import { ViewTransition } from "react";

const PasswordLayout = ({ children }: { children: React.ReactNode }) => (
  <ViewTransition enter="slide-left" exit="slide-right-skew">
    <Center height="100%" width="100%">
      <VStack maxWidth={420} width="100%">
        {children}
      </VStack>
    </Center>
  </ViewTransition>
);

export default PasswordLayout;
