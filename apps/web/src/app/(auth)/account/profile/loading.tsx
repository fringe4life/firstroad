import { Heading } from "@/components/heading";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { ProfileSkeleton } from "@/features/auth/components/profile-skeleton";

const ProfileLoading = () => (
  <>
    <Heading description="All your profile information" title="Profile" />
    <ReducedMotionFallback>
      <ProfileSkeleton />
    </ReducedMotionFallback>
  </>
);

export default ProfileLoading;
