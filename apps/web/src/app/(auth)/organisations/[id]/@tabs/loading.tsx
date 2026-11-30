import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";
import { TabsSkeleton } from "@/components/skeletons/tabs-skeleton";

const AdminTabsLoading = () => (
  <ReducedMotionFallback>
    <TabsSkeleton />
  </ReducedMotionFallback>
);

export default AdminTabsLoading;
