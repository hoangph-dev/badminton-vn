import Link from "next/link";
import { Trophy } from "lucide-react";
import { disciplineLabel, type Tournament } from "@/lib/badminton";

/** Dải chữ chạy các nhà vô địch gần đây. Bản lặp thứ hai chỉ để chạy liền mạch. */
export function ChampionsMarquee({ tournaments }: { tournaments: Tournament[] }) {
  const items = tournaments.flatMap((t) =>
    t.results.map((r) => ({
      key: `${t.slug}-${r.discipline}`,
      href: `/giai/${t.slug}`,
      event: `${t.name} · ${disciplineLabel[r.discipline]}`,
      names: r.champions.map((p) => p.name).join(" / "),
    })),
  );
  return (
    <section
      aria-label="Nhà vô địch gần đây"
      className="marquee overflow-hidden bg-brand-ink py-3 text-white motion-reduce:overflow-x-auto"
      style={{ "--marquee-duration": `${items.length * 5}s` } as React.CSSProperties}
    >
      <div className="marquee-track flex">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy} className="flex shrink-0 motion-reduce:last:hidden">
            {items.map((item) => (
              <li key={item.key} className="px-5">
                <Link
                  href={item.href}
                  tabIndex={copy ? -1 : undefined}
                  className="flex items-center gap-2 whitespace-nowrap text-sm hover:underline"
                >
                  <Trophy aria-hidden className="size-4 text-brand-yellow" />
                  <strong>{item.names}</strong> {item.event}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
