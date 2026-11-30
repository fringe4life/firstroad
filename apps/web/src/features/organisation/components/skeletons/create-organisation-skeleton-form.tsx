import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";

const CreateOrganisationSkeletonForm = () => (
  <VStack gap={2} width="100%">
    <Skeleton height={36} width="100%" />
    <Skeleton height={36} width="100%" />
  </VStack>
);

export { CreateOrganisationSkeletonForm };
