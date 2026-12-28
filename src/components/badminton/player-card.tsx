import Link from "next/link";
import {
  countryName,
  eventName,
  formatDate,
  isCurrentRank,
  todayInVietnam,
  type Player,
} from "@/lib/badminton";
import { PlayerPhoto } from "./player-photo";

export function PlayerCard({ player }: { player: Player }) {
  const current = player.retired
    ? undefined
    : player.current.find((r) => isCurrentRank(r, todayInVietnam()));
  const highest = player.highest[0];
  return (
    <Link
      href={`/tay-vot/${player.slug}`}
      className="flex h-full items-center gap-4 rounded-2xl border bg-card p-4 transition-colors hover:border-primary"
    >
      <PlayerPhoto player={player} className="size-20 shrink-0 rounded-xl" />
      <div className="min-w-0">
        <h3 className="font-bold">{player.name}</h3>
        <p className="text-sm text-muted-foreground">
          {countryName(player.country)} · {eventName(player.event)}
        </p>
        {current ? (
          <p className="mt-1 text-sm">
            <span className="font-semibold text-primary">Hạng {current.rank}</span>{" "}
            <span className="text-muted-foreground">({formatDate(current.date)})</span>
          </p>
        ) : (
          highest && (
            <p className="mt-1 text-sm text-muted-foreground">
              {player.retired && "Đã giải nghệ · "}Cao nhất: hạng {highest.rank}
            </p>
          )
        )}
      </div>
    </Link>
  );
}
