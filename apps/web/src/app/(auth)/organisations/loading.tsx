import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@/components/heading";
import { ActionsSkeleton } from "@/components/skeletons/actions-skeleton";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { OrganisationsSkeleton } from "@/features/organisation/components/skeletons/organisations-skeleton";

const OrganisationsLoading = () => (
  <VStack gap={8} height="100%">
    <Heading
      actions={<ActionsSkeleton />}
      description="All your Organisations"
      title="Organisations"
    />
    <ReducedMotionFallback>
      <OrganisationsSkeleton />
    </ReducedMotionFallback>
  </VStack>
);

export default OrganisationsLoading;
