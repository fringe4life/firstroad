import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";

const TimeAgoFallback = () => (
  <HStack align="center" gap={2}>
    <Skeleton height={16} width={64} />
    <Skeleton height={16} width={8} />
    <Skeleton height={16} width={48} />
  </HStack>
);

export { TimeAgoFallback };
