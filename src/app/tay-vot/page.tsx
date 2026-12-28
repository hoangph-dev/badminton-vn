import { PlayerCard } from "@/components/badminton/player-card";
import { SourceNote } from "@/components/badminton/source-note";
import { PageShell } from "@/components/landing/page-shell";
import { internationalPlayers, vietnamesePlayers } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const revalidate = 3600;

export const metadata = pageMetadata(
  "Hồ sơ tay vợt cầu lông Việt Nam và thế giới",
  "Thứ hạng, thành tích và các trận chung kết gần đây của tay vợt cầu lông Việt Nam và những ngôi sao thế giới.",
  "/tay-vot",
);

export default function PlayersPage() {
  return (
    <PageShell>
      <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Tay vợt cầu lông</h1>
      <p className="mt-3 text-muted-foreground">
        Ngày trong ngoặc là thời điểm thứ hạng được ghi nhận.
      </p>
      {[
        { title: "Việt Nam", list: vietnamesePlayers },
        { title: "Quốc tế", list: internationalPlayers },
      ].map(({ title, list }) => (
        <section key={title} className="mt-10">
          <h2 className="mb-4 text-2xl font-bold">{title}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <PlayerCard key={p.slug} player={p} />
            ))}
          </div>
        </section>
      ))}
      <SourceNote />
    </PageShell>
  );
}
