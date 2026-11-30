"use cache: remote";
import { Button } from "@astryxdesign/core/Button";
import { LucidePlus } from "lucide-react";
import { Heading } from "@/components/heading";
import { onboardingPath } from "@/path";

const SelectActiveOrganisationHeading = async () => (
  <Heading
    actions={
      <Button
        href={onboardingPath()}
        icon={<LucidePlus />}
        label="Create Organisation"
      />
    }
    description="Select your active organisation"
    title="Select Active Organisation"
  />
);

export { SelectActiveOrganisationHeading };
