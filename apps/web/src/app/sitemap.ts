import type { MetadataRoute } from "next";
import { homePath } from "@/path";

const appUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/u, "");

// Public URLs whose paths are fixed in the app. Auth, account, organisation,
// and edit routes stay out: they are private and disallowed in robots.ts.
const publicStaticPaths = [homePath()] as const;

const sitemap = (): MetadataRoute.Sitemap => {
  if (!appUrl) {
    return [];
  }

  return publicStaticPaths.map((path) => ({
    changeFrequency: "yearly",
    priority: 1,
    url: `${appUrl}${path}`,
  }));
};

export default sitemap;
