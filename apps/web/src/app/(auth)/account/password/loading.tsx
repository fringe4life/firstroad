import { Heading } from "@/components/heading";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { PasswordSkeleton } from "@/features/password/components/skeletons/password-skeleton";

const PasswordLoading = () => (
  <>
    <Heading description="All your password information" title="Password" />
    <ReducedMotionFallback>
      <PasswordSkeleton />
    </ReducedMotionFallback>
  </>
);

export default PasswordLoading;
