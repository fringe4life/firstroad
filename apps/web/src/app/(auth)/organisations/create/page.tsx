import { Center } from "@astryxdesign/core/Center";
import { CardCompact } from "@/components/card-compact";
import { CreateOrganisationForm } from "@/features/organisation/components/create-organisation-form";

const CreateOrganisationsPage = () => (
  <Center height="100%" maxWidth={420} width="100%">
    <CardCompact
      content={<CreateOrganisationForm />}
      description="Create an organisation for your team"
      title="Create Organisation"
    />
  </Center>
);

export default CreateOrganisationsPage;
