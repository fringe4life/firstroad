import { Center } from "@astryxdesign/core/Center";
import { CardCompact } from "@/components/card-compact";
import { Suspend } from "@/components/suspend";
import { CreateOrganisationForm } from "@/features/organisation/components/create-organisation-form";
import { CreateOrganisationSkeletonForm } from "@/features/organisation/components/skeletons/create-organisation-skeleton-form";

const OnboardingPage = () => (
  <Center height="100%" maxWidth={420} width="100%">
    <CardCompact
      content={
        <Suspend fallback={<CreateOrganisationSkeletonForm />}>
          <CreateOrganisationForm />
        </Suspend>
      }
      description="Create an organisation to get started"
      title="Create Organisation"
    />
  </Center>
);

export default OnboardingPage;
