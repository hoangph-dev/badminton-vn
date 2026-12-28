import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayerNames } from "@/components/badminton/player-names";
import { PlayerPhoto } from "@/components/badminton/player-photo";
import { SourceNote } from "@/components/badminton/source-note";
import { PageShell } from "@/components/landing/page-shell";
import { Badge } from "@/components/ui/badge";
import {
  countryName,
  disciplineLabel,
  eventName,
  formatDate,
  isCurrentRank,
  placeName,
  todayInVietnam,
  type Player,
  type Ranking,
} from "@/lib/badminton";
import { finalsOf, getPlayer, players, tournaments } from "@/lib/data";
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
      <span className="block text-sm font-normal text-muted-foreground">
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
      <div className="grid gap-8 md:grid-cols-[260px_1fr]">
        <figure>
          <PlayerPhoto
            player={p}
            priority
            className={
              p.image
                ? "aspect-[4/5] w-full max-w-xs rounded-2xl"
                : "size-24 rounded-2xl md:aspect-square md:size-auto md:w-full"
            }
          />
          {p.image && (
            <figcaption className="mt-2 text-xs text-muted-foreground">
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
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">{p.name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{intro(p)}</p>
          <dl className="mt-6 grid gap-5 rounded-2xl border bg-card p-5 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-bold">{value}</dd>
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
                <Badge variant={won ? "default" : "outline"}>{won ? "Vô địch" : "Á quân"}</Badge>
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
