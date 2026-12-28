import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { formatRange, placeName, type Status, type Tournament } from "@/lib/badminton";
import { StatusBadge } from "./status-badge";

export type TournamentSummary = Pick<
  Tournament,
  "slug" | "name" | "season" | "start" | "end" | "level" | "host"
> & { status: Status };

export function TournamentCard({ tournament: t }: { tournament: TournamentSummary }) {
  return (
    <Link
      href={`/giai/${t.slug}`}
      className="flex h-full flex-col rounded-2xl border bg-card p-5 transition-colors hover:border-primary"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-primary">{t.level}</span>
        <StatusBadge status={t.status} />
      </div>
      <h3 className="mt-2 text-lg font-bold">
        {t.name} {t.season}
      </h3>
      <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
        <CalendarDays className="size-4 shrink-0" /> {formatRange(t.start, t.end)}
      </p>
      <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
        <MapPin className="size-4 shrink-0" /> {placeName(t.host)}
      </p>
    </Link>
  );
}
