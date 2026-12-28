import { Calendar } from "@/components/badminton/calendar";
import { SourceNote } from "@/components/badminton/source-note";
import { PageShell } from "@/components/landing/page-shell";
import { statusOf, todayInVietnam } from "@/lib/badminton";
import { nextTournaments, tournaments } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const revalidate = 3600;

export const metadata = pageMetadata(
  "Lịch thi đấu cầu lông BWF World Tour",
  "Lịch các giải cầu lông BWF World Tour theo từng tháng: ngày thi đấu, địa điểm, cấp giải và nhà vô địch.",
  "/lich-dau",
);

const levels = [
  "World Tour Finals", "Super 1000", "Super 750", "Super 500", "Super 300", "Super 100",
];

export default function CalendarPage() {
  const today = todayInVietnam();
  const list = tournaments.map((t) => ({
    slug: t.slug,
    name: t.name,
    season: t.season,
    start: t.start,
    end: t.end,
    level: t.level,
    host: t.host,
    status: statusOf(t, today),
  }));
  const defaultSeason = (nextTournaments(today)[0] ?? tournaments[tournaments.length - 1]).season;

  return (
    <PageShell>
      <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Lịch BWF World Tour</h1>
      <p className="mb-8 mt-3 text-muted-foreground">
        Ngày ghi theo lịch của nước chủ nhà. Bấm vào một giải để xem địa điểm, tiền thưởng và kết quả.
      </p>
      <Calendar tournaments={list} levels={levels} defaultSeason={defaultSeason} />
      <SourceNote />
    </PageShell>
  );
}
