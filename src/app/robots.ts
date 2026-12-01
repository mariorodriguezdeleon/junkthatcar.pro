import type { MetadataRoute } from "next";
import { DRAFT_MODE } from "@/lib/constants";

export const dynamic = "force-static";

/*
 * Draft mode: nothing is routable except the placeholder, so robots.txt asks
 * crawlers to stay out entirely instead of advertising a sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  if (DRAFT_MODE) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://junkthatcar.pro";

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
