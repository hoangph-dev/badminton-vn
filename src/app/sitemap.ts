import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { players, tournaments } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/lich-dau",
    "/tay-vot",
    "/quyen-rieng-tu",
    ...tournaments.map((t) => `/giai/${t.slug}`),
    ...players.map((p) => `/tay-vot/${p.slug}`),
  ].map((path) => ({ url: `${site.url}${path}` }));
}
