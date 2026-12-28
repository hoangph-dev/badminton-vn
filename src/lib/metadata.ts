import type { Metadata } from "next";
import { site } from "@/data/site";

/** Metadata cho trang con: tiêu đề, canonical và Open Graph đồng bộ với nhau. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "vi_VN",
      type: "website",
      images: ["/badminton_vn_A1@2x.png"],
    },
  };
}
