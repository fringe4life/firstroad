import { Grid } from "@astryxdesign/core/Grid";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspend } from "@/components/suspend";
import { ProfileHeading } from "@/features/auth/components/profile-heading";
import { ProfileSkeleton } from "@/features/auth/components/profile-skeleton";
import { UserProfileCard } from "@/features/auth/components/user-profile-card";
import { getUserOrRedirect } from "@/features/auth/queries/get-user-or-redirect";
import type { User } from "@/features/auth/types";
import { TicketStatsCard } from "@/features/ticket/components/ticket-stats-card";
import { getUserTicketStats } from "@/features/ticket/queries/get-user-ticket-stats";

export const metadata: Metadata = {
  description: "Manage your First Road profile and account settings.",
  title: "Profile",
};

const ProfileContent = async ({ user }: { user: User }) => {
  const stats = await getUserTicketStats(user.id);

  return (
    <Grid
      align="start"
      columns={{ max: 2, minWidth: 320 }}
      gap={6}
      width="100%"
    >
      <UserProfileCard user={user} />
      <TicketStatsCard stats={stats} />
    </Grid>
  );
};

const ProfilePage = async () => {
  await connection();
  const user = await getUserOrRedirect();

  return (
    <>
      <ProfileHeading />
      <Suspend fallback={<ProfileSkeleton />}>
        <ProfileContent user={user} />
      </Suspend>
    </>
  );
};

export default ProfilePage;
