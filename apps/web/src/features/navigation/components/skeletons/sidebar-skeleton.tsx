import { Divider } from "@astryxdesign/core/Divider";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";

const SidebarSkeleton = () => (
  <VStack gap={2}>
    <Skeleton height={48} index={0} width={40} />
    <Skeleton height={48} index={1} width={40} />
    <Skeleton height={48} index={2} width={40} />
    <Divider />
    <Skeleton height={48} index={3} width={40} />
    <Skeleton height={48} index={4} width={40} />
  </VStack>
);

export { SidebarSkeleton };
