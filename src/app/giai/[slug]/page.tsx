import { notFound } from "next/navigation";
import { PlayerNames } from "@/components/badminton/player-names";
import { SourceNote } from "@/components/badminton/source-note";
import { StatusBadge } from "@/components/badminton/status-badge";
import { PageShell } from "@/components/landing/page-shell";
import { site } from "@/data/site";
import {
  daysBetween,
  disciplineLabel,
  formatPrize,
  formatRange,
  placeName,
  statusOf,
  todayInVietnam,
} from "@/lib/badminton";
import { getTournament, tournaments } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const revalidate = 3600;
export const dynamicParams = false;

export const generateStaticParams = () => tournaments.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/giai/[slug]">) {
  const { slug } = await params;
  const t = getTournament(slug);
  if (!t) notFound();
  return pageMetadata(
    `${t.name} ${t.season}: lịch thi đấu và kết quả`,
    `${t.name} ${t.season} (${t.level}) diễn ra ${formatRange(t.start, t.end)} tại ${placeName(t.host)}. Xem địa điểm, tiền thưởng và nhà vô địch.`,
    `/giai/${t.slug}`,
  );
}

export default async function TournamentPage({ params }: PageProps<"/giai/[slug]">) {
  const { slug } = await params;
  const t = getTournament(slug);
  if (!t) notFound();

  const today = todayInVietnam();
  const status = statusOf(t, today);
  const facts = [
    ["Thời gian", formatRange(t.start, t.end)],
    ["Địa điểm", placeName(t.host)],
    ["Nhà thi đấu", t.venue ?? "Chưa công bố"],
    ["Cấp giải", t.level],
    ["Tổng tiền thưởng", t.prize ? formatPrize(t.prize) : "Chưa công bố"],
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: `${t.name} ${t.season}`,
    sport: "Badminton",
    startDate: t.start,
    endDate: t.end,
    eventStatus: `https://schema.org/${t.cancelled ? "EventCancelled" : "EventScheduled"}`,
    location: { "@type": "Place", name: t.venue ?? t.host, address: t.host },
    url: `${site.url}/giai/${t.slug}`,
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <StatusBadge status={status} />
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
        {t.name} {t.season}
      </h1>
      {status === "upcoming" && (
        <p className="mt-3 text-lg font-semibold text-primary">
          Còn {daysBetween(today, t.start)} ngày nữa
        </p>
      )}
      <dl className="mt-8 grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mb-4 mt-10 text-2xl font-bold">Kết quả chung kết</h2>
      {t.results.length ? (
        <ul className="grid gap-4 md:grid-cols-2">
          {t.results.map((r) => (
            <li key={r.discipline} className="rounded-2xl border bg-card p-5">
              <p className="text-sm font-semibold text-primary">{disciplineLabel[r.discipline]}</p>
              <p className="mt-2 font-bold">
                <span className="sr-only">Vô địch: </span>
                <span aria-hidden>🏆 </span>
                <PlayerNames players={r.champions} />
              </p>
              <p className="mt-1 text-muted-foreground">
                Á quân: <PlayerNames players={r.runnersUp} />
              </p>
              {r.score && <p className="mt-2 text-sm">Tỷ số: {r.score}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">
          {status === "cancelled"
            ? "Giải đã bị hủy."
            : status === "finished"
              ? "Kết quả sẽ hiện khi nguồn cập nhật."
              : "Kết quả sẽ tự hiện sau khi giải kết thúc."}
        </p>
      )}
      <SourceNote page={t.page ?? `${t.season} BWF World Tour`} />
    </PageShell>
  );
}
