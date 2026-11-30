import { Suspend } from "@/components/suspend";
import type { Time } from "../types";
import { TimeAgoFallback } from "./skeletons/time-ago-skeleton";
import { TimeAgoClient } from "./time-ago-client";

// Main component with Suspense boundary
const TimeAgo = <T extends Time>({ createdAt, updatedAt }: T) => (
  <Suspend fallback={<TimeAgoFallback />} reducedMotion="keep">
    <TimeAgoClient createdAt={createdAt} updatedAt={updatedAt} />
  </Suspend>
);

export { TimeAgo };
