import { Banner } from "@astryxdesign/core/Banner";
import { ShieldCheck } from "lucide-react";

const AdminAreaBanner = () => (
  <Banner
    description="Managing organizations requires admin privileges"
    icon={<ShieldCheck />}
    status="warning"
    title="You're in the Admin Area"
  />
);

export { AdminAreaBanner };
