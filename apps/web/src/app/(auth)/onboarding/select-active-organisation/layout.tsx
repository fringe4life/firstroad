import { VStack } from "@astryxdesign/core/VStack";

const SelectActiveOrganisationLayout = ({
  children,
}: LayoutProps<"/onboarding/select-active-organisation">) => (
  <VStack gap={8} height="100%">
    {children}
  </VStack>
);

export default SelectActiveOrganisationLayout;
