import Link from "next/link";
import { Trophy } from "lucide-react";
import { disciplineLabel, formatDate, type PlayerSummary } from "@/lib/badminton";
import { disciplineTone } from "@/lib/colors";
import { PlayerPhoto } from "./player-photo";
import { PlayerTransition } from "./player-transition";

export function PlayerCard({ player: p }: { player: PlayerSummary }) {
  return (
    <Link
      href={`/tay-vot/${p.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-[translate,border-color] duration-300 hover:-translate-y-1.5 hover:border-brand-ink"
    >
      <div className="relative overflow-hidden">
        <PlayerTransition slug={p.slug}>
          <PlayerPhoto
            player={p}
            className="aspect-[4/5] w-full [--court-radius:calc(var(--radius)*1.4)] transition-transform duration-500 group-hover:scale-105"
          />
        </PlayerTransition>
        {p.rank && (
          <span
            title={`Cập nhật ${formatDate(p.rank.date)}`}
            className="absolute bottom-0 left-0 rounded-tr-lg bg-brand-yellow px-3 py-1 text-sm font-extrabold text-brand-ink"
          >
            Hạng {p.rank.rank}
          </span>
        )}
      </div>
      <div className="flex-1 p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold leading-tight sm:text-lg">{p.name}</h3>
          {p.titles > 0 && (
            <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-ochre">
              <Trophy aria-hidden className="size-4" /> {p.titles}
              <span className="sr-only"> danh hiệu</span>
            </span>
          )}
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {p.country}
          {p.retired && " · Đã giải nghệ"}
        </p>
        <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
          {p.disciplines.map((d) => (
            <span key={d} className={`text-sm font-semibold ${disciplineTone(d).text}`}>
              {disciplineLabel[d]}
            </span>
          ))}
        </p>
      </div>
    </Link>
  );
}
