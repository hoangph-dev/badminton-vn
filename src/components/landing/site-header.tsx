import Link from "next/link";
import { MainNav } from "./main-nav";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { Logo } from "./logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" aria-label={site.name}>
          <Logo />
        </Link>
        <MainNav />
        <Button asChild size="lg" className="hidden px-4 sm:inline-flex">
          <a href={site.tiktok.url} target="_blank" rel="noopener noreferrer">
            Follow TikTok
          </a>
        </Button>
      </div>
    </header>
  );
}
