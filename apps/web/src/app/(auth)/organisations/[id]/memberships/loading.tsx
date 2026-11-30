import { Heading } from "@/components/heading";
import { ActionsSkeleton } from "@/components/skeletons/actions-skeleton";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { MembershipsSkeleton } from "@/features/memberships/components/skeletons/memberships-skeleton";

const MembershipsLoading = () => (
  <>
    <Heading
      actions={<ActionsSkeleton />}
      description="Manage your members"
      title="Memberships"
    />
    <ReducedMotionFallback>
      <MembershipsSkeleton />
    </ReducedMotionFallback>
  </>
);

export default MembershipsLoading;
