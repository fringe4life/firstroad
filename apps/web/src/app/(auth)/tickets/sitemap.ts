import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getAllTicketSlugs } from "@/features/ticket/queries/get-all-ticket-slugs";
import { ticketPath } from "@/path";
import { ticketSitemapCache } from "@/utils/cache-tags";

const appUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/u, "");

const getTicketSitemapEntries = async (
  baseUrl: string,
): Promise<MetadataRoute.Sitemap> => {
  "use cache";
  cacheLife("max");
  cacheTag(ticketSitemapCache());

  const tickets = await getAllTicketSlugs();

  return tickets.map(({ slug, updatedAt }) => ({
    changeFrequency: "weekly" as const,
    lastModified: updatedAt,
    priority: 0.8,
    url: `${baseUrl}${ticketPath(slug)}`,
  }));
};

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  if (!appUrl) {
    return [];
  }

  return await getTicketSitemapEntries(appUrl);
};

export default sitemap;
