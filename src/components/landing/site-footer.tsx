import Link from "next/link";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { site } from "@/data/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t pb-24 sm:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <Reveal direction="scale" className="court-inset rounded-2xl bg-brand-yellow px-6 py-12 text-center text-brand-ink md:py-14">
          <h2 className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
            Follow để không bỏ lỡ trận nào
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-medium">
            Những trận cầu lông BWF hay nhất được cắt gọn, cập nhật liên tục trên TikTok.
          </p>
          <Button
            asChild
            className="mt-6 h-12 bg-brand-ink px-8 text-base font-bold text-white hover:bg-brand-deep"
          >
            <a href={site.tiktok.url} target="_blank" rel="noopener noreferrer">
              Follow {site.tiktok.handle}
            </a>
          </Button>
        </Reveal>
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-3 text-sm text-muted-foreground">{site.tagline}</p>
          </div>
          <div className="text-sm">
            <p className="font-semibold">Hợp tác & quảng cáo</p>
            <a
              href={site.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-primary hover:underline"
            >
              <Send className="size-4" /> Nhắn tin {site.tiktok.handle}
            </a>
          </div>
        </div>
        <p className="mt-10 border-t pt-6 text-xs text-muted-foreground">
          Trang không liên kết với BWF. Dữ liệu từ Wikipedia theo giấy phép CC BY-SA 4.0. ©{" "}
          {new Date().getFullYear()} {site.name}.{" "}
          <Link href="/quyen-rieng-tu" className="underline hover:text-foreground">
            Quyền riêng tư
          </Link>
        </p>
      </div>
    </footer>
  );
}
