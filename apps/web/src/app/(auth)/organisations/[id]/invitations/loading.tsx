import { Heading } from "@/components/heading";
import { ActionsSkeleton } from "@/components/skeletons/actions-skeleton";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { InvitationsSkeleton } from "@/features/invitations/components/skeletons/invitations-skeleton";

const InvitationsLoader = () => (
  <>
    <Heading
      actions={<ActionsSkeleton />}
      description="Manage invitations"
      title="Invitations"
    />
    <ReducedMotionFallback>
      <InvitationsSkeleton />
    </ReducedMotionFallback>
  </>
);

export default InvitationsLoader;
