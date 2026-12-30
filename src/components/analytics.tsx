"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { site } from "@/data/site";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// gtag.js chỉ nhận đối tượng `arguments`, không nhận mảng thường.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
}

let started = false;

function start() {
  if (started) return;
  started = true;
  // gtag.js có thể tải xong trước và đã tự tạo dataLayer.
  window.dataLayer ??= [];
  gtag("js", new Date());
  gtag("config", site.gaId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

/**
 * Google Analytics 4. Tự gửi lượt xem theo đường dẫn, nên đổi bộ lọc không bị tính là xem trang.
 * Nếu bật "Enhanced measurement" trong GA4 thì phải tắt mục đếm theo lịch sử trình duyệt,
 * không thì mỗi lần chuyển trang bị đếm hai lần.
 */
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    // Chờ một nhịp để tiêu đề của trang mới kịp cập nhật.
    const timer = setTimeout(() => {
      start();
      gtag("event", "page_view", {
        page_location: window.location.href,
        page_title: document.title,
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    // Đếm riêng lượt bấm sang TikTok vì đó là mục tiêu chính của trang.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link || !link.href.startsWith(site.tiktok.url)) return;
      start();
      gtag("event", "tiktok_click", { link_text: link.textContent?.trim() });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} />;
}
