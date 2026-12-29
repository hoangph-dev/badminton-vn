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
      className="group relative block overflow-hidden rounded-2xl bg-brand-ink shadow-sm transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-xl"
    >
      <PlayerTransition slug={p.slug}>
        <PlayerPhoto
          player={p}
          className="aspect-[3/4] w-full transition-transform duration-500 group-hover:scale-105"
        />
      </PlayerTransition>
      {p.rank && (
        <span
          title={`Cập nhật ${formatDate(p.rank.date)}`}
          className="absolute left-3 top-3 rounded-xl bg-brand-yellow px-2.5 py-1 text-sm font-extrabold text-brand-ink shadow-lg"
        >
          Hạng {p.rank.rank}
        </span>
      )}
      {p.titles > 0 && (
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-xl bg-brand-ink/80 px-2.5 py-1 text-sm font-bold text-brand-yellow">
          <Trophy aria-hidden className="size-4" /> {p.titles}
          <span className="sr-only"> danh hiệu</span>
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-ink via-brand-ink/85 to-transparent p-3 pt-14 text-white sm:p-4 sm:pt-16">
        <h3 className="font-bold leading-tight sm:text-lg">{p.name}</h3>
        <p className="mt-0.5 text-sm text-white/85">
          {p.country}
          {p.retired && " · Đã giải nghệ"}
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          {p.disciplines.map((d) => (
            <span
              key={d}
              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${disciplineTone(d).solid}`}
            >
              {disciplineLabel[d]}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
