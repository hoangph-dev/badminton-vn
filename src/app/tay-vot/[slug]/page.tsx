import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayerNames } from "@/components/badminton/player-names";
import { PlayerPhoto } from "@/components/badminton/player-photo";
import { PlayerTransition } from "@/components/badminton/player-transition";
import { SourceNote } from "@/components/badminton/source-note";
import { PageShell } from "@/components/landing/page-shell";
import { Badge } from "@/components/ui/badge";
import {
  countryName,
  disciplineLabel,
  disciplinesOf,
  eventName,
  formatDate,
  isCurrentRank,
  placeName,
  todayInVietnam,
  type Player,
  type Ranking,
} from "@/lib/badminton";
import { finalsOf, getPlayer, players, tournaments } from "@/lib/data";
import { disciplineTone } from "@/lib/colors";
import { pageMetadata } from "@/lib/metadata";

export const revalidate = 3600;
export const dynamicParams = false;

export const generateStaticParams = () => players.map(({ slug }) => ({ slug }));

function intro(p: Player): string {
  const born = p.birthDate ? `, sinh ngày ${formatDate(p.birthDate)}` : "";
  const verb = p.retired ? "đã giải nghệ, từng thi đấu" : "thi đấu";
  return `${p.name} là tay vợt cầu lông ${countryName(p.country)}${born}, ${verb} nội dung ${eventName(p.event).toLowerCase()}.`;
}

export async function generateMetadata({ params }: PageProps<"/tay-vot/[slug]">) {
  const { slug } = await params;
  const p = getPlayer(slug);
  if (!p) notFound();
  return pageMetadata(
    `${p.name}: thứ hạng và thành tích`,
    `${intro(p)} Xem thứ hạng thế giới và các trận chung kết gần đây.`,
    `/tay-vot/${p.slug}`,
  );
}

function Ranks({ list }: { list: Ranking[] }) {
  return list.map((r) => (
    <span key={`${r.discipline}-${r.date}`} className="block">
      Hạng {r.rank}
      <span className="block text-sm font-normal text-white/75">
        {r.discipline && `${disciplineLabel[r.discipline]} · `}
        {formatDate(r.date)}
      </span>
    </span>
  ));
}

export default async function PlayerPage({ params }: PageProps<"/tay-vot/[slug]">) {
  const { slug } = await params;
  const p = getPlayer(slug);
  if (!p) notFound();

  const today = todayInVietnam();
  const tone = disciplineTone(disciplinesOf(p)[0]);
  const finals = finalsOf(p);
  const rankIsCurrent = p.current.some((r) => isCurrentRank(r, today));
  const facts: [string, React.ReactNode][] = [];
  if (!p.retired && p.current.length)
    facts.push([
      rankIsCurrent ? "Hạng thế giới hiện tại" : "Hạng thế giới ghi nhận gần nhất",
      <Ranks key="c" list={p.current} />,
    ]);
  if (p.highest.length) facts.push(["Hạng cao nhất", <Ranks key="h" list={p.highest} />]);
  if (p.wins !== null && p.losses !== null)
    facts.push(["Thắng / thua sự nghiệp", `${p.wins} / ${p.losses}`]);
  if (p.birthPlace) facts.push(["Nơi sinh", placeName(p.birthPlace)]);
  if (p.heightCm) facts.push(["Chiều cao", `${p.heightCm} cm`]);
  if (p.handedness) facts.push(["Tay thuận", p.handedness === "L" ? "Trái" : "Phải"]);

  return (
    <PageShell>
      <div
        className={`relative grid gap-8 overflow-hidden rounded-3xl bg-linear-to-br p-5 md:grid-cols-[260px_1fr] md:p-8 ${tone.gradient}`}
      >
        <div aria-hidden className="absolute inset-0 bg-brand-ink/60" />
        <figure className="relative">
          <PlayerTransition slug={p.slug}>
            <PlayerPhoto
              player={p}
              priority
              className={
                p.image
                  ? "aspect-[4/5] w-full max-w-xs rounded-2xl shadow-2xl"
                  : "size-28 rounded-2xl shadow-2xl md:aspect-square md:size-auto md:w-full"
              }
            />
          </PlayerTransition>
          {p.image && (
            <figcaption className="mt-2 text-xs text-white/80">
              Ảnh:{" "}
              <a
                href={p.image.source}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {p.image.author} · {p.image.license}
              </a>
            </figcaption>
          )}
        </figure>
        <div className="relative text-white">
          <div className="flex flex-wrap gap-2">
            {disciplinesOf(p).map((d) => (
              <span
                key={d}
                className={`rounded-full px-3 py-1 text-xs font-bold ${disciplineTone(d).solid}`}
              >
                {disciplineLabel[d]}
              </span>
            ))}
          </div>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">{p.name}</h1>
          <p className="mt-3 text-lg text-white/85">{intro(p)}</p>
          <dl className="mt-6 grid gap-5 rounded-2xl bg-white/12 p-5 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-white/75">{label}</dt>
                <dd className="text-xl font-extrabold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <h2 className="mb-4 mt-10 text-2xl font-bold">
        Chung kết BWF World Tour từ mùa {tournaments[0].season}
      </h2>
      {finals.length ? (
        <ul className="divide-y rounded-2xl border bg-card">
          {finals.map(({ tournament: t, result: r, won }) => (
            <li key={`${t.slug}-${r.discipline}`} className="p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={won ? "bg-brand-yellow text-brand-ink" : undefined} variant={won ? "default" : "outline"}>{won ? "Vô địch" : "Á quân"}</Badge>
                <Link href={`/giai/${t.slug}`} className="font-bold hover:text-primary hover:underline">
                  {t.name} {t.season}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {t.level} · {disciplineLabel[r.discipline]}
                </span>
              </div>
              <p className="mt-2 text-sm">
                {won ? "Thắng" : "Thua"}{" "}
                <PlayerNames players={won ? r.runnersUp : r.champions} />
                {r.score && ` · ${r.score}`}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">Chưa vào trận chung kết nào trong giai đoạn này.</p>
      )}
      <SourceNote page={p.page} />
    </PageShell>
  );
}
