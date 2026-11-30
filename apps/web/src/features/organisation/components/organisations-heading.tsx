"use cache: remote";
import { Button } from "@astryxdesign/core/Button";
import { LucidePlus } from "lucide-react";
import { Heading } from "@/components/heading";
import { organisationsCreatePath } from "@/path";

const OrganisationsHeading = async () => (
  <Heading
    actions={
      <Button
        href={organisationsCreatePath()}
        icon={<LucidePlus />}
        label="Create Organisation"
      />
    }
    description="All your Organisations"
    title="Organisations"
  />
);

export { OrganisationsHeading };
