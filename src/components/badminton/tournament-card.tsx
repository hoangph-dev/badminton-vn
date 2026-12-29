import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { formatRange, placeName, type Status, type Tournament } from "@/lib/badminton";
import { levelTone } from "@/lib/colors";
import { StatusBadge } from "./status-badge";

export type TournamentSummary = Pick<
  Tournament,
  "slug" | "name" | "season" | "start" | "end" | "level" | "host"
> & { status: Status };

export function TournamentCard({ tournament: t }: { tournament: TournamentSummary }) {
  const tone = levelTone(t.level);
  const [, month, day] = t.start.split("-").map(Number);
  return (
    <Link
      href={`/giai/${t.slug}`}
      className="group flex h-full overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-xl"
    >
      <span
        aria-hidden
        className={`flex w-20 shrink-0 flex-col items-center justify-center bg-linear-to-br ${tone.gradient}`}
      >
        <span className="text-3xl font-extrabold text-white drop-shadow-md transition-transform duration-300 group-hover:scale-125">
          {day}
        </span>
        <span className="text-xs font-bold text-white drop-shadow-md">Thg {month}</span>
      </span>
      <div className="min-w-0 flex-1 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`text-sm font-bold ${tone.text}`}>{t.level}</span>
          <StatusBadge status={t.status} />
        </div>
        <h3 className="mt-1 text-lg font-bold">
          {t.name} {t.season}
        </h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4 shrink-0" /> {formatRange(t.start, t.end)}
        </p>
        <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0" /> {placeName(t.host)}
        </p>
      </div>
    </Link>
  );
}
