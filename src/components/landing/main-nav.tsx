"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/lich-dau", section: "/giai", label: "Lịch đấu" },
  { href: "/tay-vot", section: "/tay-vot", label: "Tay vợt" },
];

export function MainNav() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-4 text-sm font-semibold whitespace-nowrap sm:gap-6">
      {nav.map(({ href, section, label }) => {
        const active = pathname.startsWith(href) || pathname.startsWith(section);
        return (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className={cn(
              "relative py-2 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:rounded-full after:bg-brand-yellow after:transition-transform hover:text-foreground hover:after:scale-x-100",
              active ? "text-foreground" : "text-muted-foreground after:scale-x-0",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
