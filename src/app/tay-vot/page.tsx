import { Suspense } from "react";
import { PlayerExplorer, PlayerGrid } from "@/components/badminton/player-explorer";
import { SourceNote } from "@/components/badminton/source-note";
import { PageShell } from "@/components/landing/page-shell";
import { todayInVietnam } from "@/lib/badminton";
import { players, summarize } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const revalidate = 3600;

export const metadata = pageMetadata(
  "Hồ sơ tay vợt cầu lông Việt Nam và thế giới",
  "Tìm và lọc tay vợt cầu lông theo quốc gia, giới tính, nội dung, thứ hạng. Xem thành tích và các trận chung kết gần đây.",
  "/tay-vot",
);

export default function PlayersPage() {
  const today = todayInVietnam();
  const list = players.map((p) => summarize(p, today));
  return (
    <PageShell>
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Tay vợt cầu lông</h1>
      <p className="mb-8 mt-3 text-muted-foreground">
        Hạng là hạng thế giới hiện tại, cúp là số danh hiệu BWF World Tour từ mùa 2025.
      </p>
      {/* HTML tĩnh có sẵn toàn bộ danh sách; bộ lọc đọc URL nên chỉ chạy ở trình duyệt. */}
      <Suspense fallback={<PlayerGrid players={list} />}>
        <PlayerExplorer players={list} />
      </Suspense>
      <SourceNote />
    </PageShell>
  );
}
