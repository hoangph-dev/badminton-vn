import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { Logo } from "./logo";

const nav = [
  { href: "/lich-dau", label: "Lịch đấu" },
  { href: "/tay-vot", label: "Tay vợt" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" aria-label={site.name}>
          <Logo />
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium whitespace-nowrap sm:gap-6">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="py-2 text-muted-foreground hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="lg" className="hidden px-4 sm:inline-flex">
          <a href={site.tiktok.url} target="_blank" rel="noopener noreferrer">
            Follow TikTok
          </a>
        </Button>
      </div>
    </header>
  );
}
