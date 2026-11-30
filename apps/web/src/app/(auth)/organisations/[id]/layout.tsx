import { VStack } from "@astryxdesign/core/VStack";
import { AdminAreaBanner } from "@/features/organisation/components/admin-area-banner";

export const instant = false;

/**
 * Layout for the organisation admin area.
 * @param children - The child components to render.
 * @param tabs - The tabs to render.
 * @returns The layout for the organisation admin area.
 */
const OrganisationsAdminLayout = ({
  children,
  tabs,
}: LayoutProps<"/organisations/[id]">) => (
  <VStack gap={8} height="100%">
    <AdminAreaBanner />
    <VStack gap={8} height="100%">
      {tabs}
      {children}
    </VStack>
  </VStack>
);

export default OrganisationsAdminLayout;
