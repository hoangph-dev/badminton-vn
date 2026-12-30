import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { MotionProvider } from "@/components/motion/motion-provider";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { site } from "@/data/site";
import "./globals.css";

// Chỉ đo trên web thật, không tính lượt mở ở máy phát triển hay bản xem trước.
const isProduction = process.env.VERCEL_ENV === "production";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.tagline} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  // Google Search Console: gỡ thẻ này thì web mất trạng thái đã xác minh.
  verification: { google: "asWxhonGkQghvwkPD6fGjCuI3ULBjz7X87sQ_-jaz3E" },
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "vi_VN",
    type: "website",
    images: ["/badminton_vn_A1@2x.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${beVietnam.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
        {isProduction && (
          <>
            <Analytics />
            <VercelAnalytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
