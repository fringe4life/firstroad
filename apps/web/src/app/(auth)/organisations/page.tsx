import { VStack } from "@astryxdesign/core/VStack";
import { connection } from "next/server";
import { Suspend } from "@/components/suspend";
import { getUserOrRedirect } from "@/features/auth/queries/get-user-or-redirect";
import { Organisations } from "@/features/organisation/components/organisations";
import { OrganisationsHeading } from "@/features/organisation/components/organisations-heading";
import { OrganisationsSkeleton } from "@/features/organisation/components/skeletons/organisations-skeleton";

const OrganisationsPage = async () => {
  await connection();
  await getUserOrRedirect();
  return (
    <VStack gap={8} height="100%">
      <OrganisationsHeading />
      <Suspend fallback={<OrganisationsSkeleton />}>
        <Organisations />
      </Suspend>
    </VStack>
  );
};

export default OrganisationsPage;
