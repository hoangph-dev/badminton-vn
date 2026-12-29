import metaJson from "@/data/generated/meta.json";
import playersJson from "@/data/generated/players.json";
import tournamentsJson from "@/data/generated/tournaments.json";
import {
  countryName,
  daysBetween,
  disciplinesOf,
  isCurrentRank,
  statusOf,
  type Player,
  type PlayerRef,
  type PlayerSummary,
  type Result,
  type Tournament,
} from "./badminton";

export const tournaments = tournamentsJson as Tournament[];
export const players = playersJson as Player[];
export const checkedAt = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Ho_Chi_Minh",
}).format(new Date(metaJson.checkedAt));

/** Quá số ngày này mà chưa kiểm tra lại được nguồn thì trang báo dữ liệu có thể cũ. */
const STALE_DAYS = 14;
export const isStale = (today: string) => daysBetween(checkedAt, today) > STALE_DAYS;

const playerByPage = new Map(players.flatMap((p) => p.links.map((link) => [link, p] as const)));

export const getTournament = (slug: string) => tournaments.find((t) => t.slug === slug);
export const getPlayer = (slug: string) => players.find((p) => p.slug === slug);
export const playerOf = (ref: PlayerRef) => (ref.page ? playerByPage.get(ref.page) : undefined);

/** Giải đang diễn ra trước, rồi tới giải sắp diễn ra. */
export const nextTournaments = (today: string) =>
  tournaments.filter((t) => ["live", "upcoming"].includes(statusOf(t, today)));

export const latestResults = (limit: number) =>
  tournaments.filter((t) => t.results.length).slice(-limit).reverse();

const bestRank = (p: Player) => Math.min(...p.highest.map((r) => r.rank), 9999);

/** Thứ hạng mới cập nhật lên đầu, sau đó tới hạng cao nhất từng đạt. */
export const vietnamesePlayers = players
  .filter((p) => p.country === "Vietnam")
  .sort(
    (a, b) =>
      (b.current[0]?.date ?? "").localeCompare(a.current[0]?.date ?? "") ||
      bestRank(a) - bestRank(b),
  );

export type PlayerFinal = { tournament: Tournament; result: Result; won: boolean };

export function finalsOf(player: Player): PlayerFinal[] {
  const has = (refs: PlayerRef[]) => refs.some((r) => playerOf(r) === player);
  return tournaments
    .flatMap((tournament) =>
      tournament.results
        .filter((result) => has(result.champions) || has(result.runnersUp))
        .map((result) => ({ tournament, result, won: has(result.champions) })),
    )
    .reverse();
}

export function summarize(p: Player, today: string): PlayerSummary {
  const fresh = p.retired ? [] : p.current.filter((r) => isCurrentRank(r, today));
  return {
    slug: p.slug,
    name: p.name,
    country: countryName(p.country),
    gender: p.gender,
    disciplines: disciplinesOf(p),
    handedness: p.handedness,
    retired: p.retired,
    birthDate: p.birthDate,
    rank: fresh.sort((a, b) => a.rank - b.rank)[0] ?? null,
    best: p.highest.length ? bestRank(p) : null,
    titles: finalsOf(p).filter((f) => f.won).length,
    image: p.image,
  };
}

/** Những người vô địch nhiều nhất trong mùa gần nhất đã có kết quả. */
export function titleLeaders(limit: number) {
  const season = Math.max(...tournaments.filter((t) => t.results.length).map((t) => t.season));
  const leaders = players
    .map((player) => {
      const finals = finalsOf(player).filter((f) => f.tournament.season === season);
      return { player, finals: finals.length, titles: finals.filter((f) => f.won).length };
    })
    .filter((x) => x.titles > 0)
    .sort((a, b) => b.titles - a.titles || b.finals - a.finals)
    .slice(0, limit);
  return { season, leaders };
}

export const totals = {
  tournaments: tournaments.length,
  finals: tournaments.reduce((n, t) => n + t.results.length, 0),
  players: players.length,
  countries: new Set(players.map((p) => countryName(p.country))).size,
};
