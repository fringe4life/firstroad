import { Heading } from "@/components/heading";
import { ActionsSkeleton } from "@/components/skeletons/actions-skeleton";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { OrganisationsSkeleton } from "@/features/organisation/components/skeletons/organisations-skeleton";

const SelectActiveOrganisationLoading = () => (
  <>
    <Heading
      actions={<ActionsSkeleton />}
      description="Select your active organisation"
      title="Select Active Organisation"
    />
    <ReducedMotionFallback>
      <OrganisationsSkeleton />
    </ReducedMotionFallback>
  </>
);

export default SelectActiveOrganisationLoading;
