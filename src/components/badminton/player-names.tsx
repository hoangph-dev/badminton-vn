import Link from "next/link";
import type { PlayerRef } from "@/lib/badminton";
import { playerOf } from "@/lib/data";

/** Tên tay vợt (hoặc cặp đôi), có liên kết nếu trang có hồ sơ của họ. */
export function PlayerNames({ players }: { players: PlayerRef[] }) {
  return (
    <span>
      {players.map((ref, i) => {
        const player = playerOf(ref);
        return (
          <span key={ref.name}>
            {i > 0 && " / "}
            {player ? (
              <Link href={`/tay-vot/${player.slug}`} className="hover:text-primary hover:underline">
                {ref.name}
              </Link>
            ) : (
              ref.name
            )}
          </span>
        );
      })}{" "}
      <span className="text-xs font-normal text-muted-foreground">
        ({[...new Set(players.map((p) => p.country))].join("/")})
      </span>
    </span>
  );
}
