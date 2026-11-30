import { Grid } from "@astryxdesign/core/Grid";
import { TicketStatsCardSkeleton } from "@/features/ticket/components/skeletons/ticket-stats-card-skeleton";
import { UserProfileCardSkeleton } from "./skeletons/user-profile-card-skeleton";

const ProfileSkeleton = () => (
  <Grid align="start" columns={{ max: 2, minWidth: 320 }} gap={6} width="100%">
    <UserProfileCardSkeleton />
    <TicketStatsCardSkeleton />
  </Grid>
);

export { ProfileSkeleton };
