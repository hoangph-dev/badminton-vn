import Link from "next/link";
import { PlayerCard } from "@/components/badminton/player-card";
import { PlayerNames } from "@/components/badminton/player-names";
import { SourceNote } from "@/components/badminton/source-note";
import { TournamentCard } from "@/components/badminton/tournament-card";
import { About } from "@/components/landing/about";
import { Faq } from "@/components/landing/faq";
import { Hero } from "@/components/landing/hero";
import { MobileFollowBar } from "@/components/landing/mobile-follow-bar";
import { ChampionsMarquee } from "@/components/landing/champions-marquee";
import { Leaderboard } from "@/components/landing/leaderboard";
import { SectionHeading } from "@/components/landing/section-heading";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { HoverLift } from "@/components/motion/hover-lift";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { disciplineLabel, formatRange, statusOf, todayInVietnam } from "@/lib/badminton";
import { disciplineTone, levelTone } from "@/lib/colors";
import { latestResults, nextTournaments, summarize, vietnamesePlayers } from "@/lib/data";

export const revalidate = 3600;

export default function Home() {
  const today = todayInVietnam();
  const [featured, ...upcoming] = nextTournaments(today);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero tournament={featured} today={today} />
        <ChampionsMarquee tournaments={latestResults(4)} />

        {upcoming.length > 0 && (
          <section className="py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-4">
              <SectionHeading eyebrow="Lịch đấu" title="Các giải tiếp theo" />
              <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {upcoming.slice(0, 6).map((t) => (
                  <StaggerItem key={t.slug}>
                    <HoverLift className="h-full">
                      <TournamentCard tournament={{ ...t, status: statusOf(t, today) }} />
                    </HoverLift>
                  </StaggerItem>
                ))}
              </Stagger>
              <Link href="/lich-dau" className="mt-6 inline-block font-semibold text-primary hover:underline">
                Xem lịch cả năm →
              </Link>
            </div>
          </section>
        )}

        <Leaderboard />

        <section className="bg-linear-to-b from-amber-50 to-emerald-50 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading eyebrow="Tay vợt" title="Tay vợt Việt Nam" />
            <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {vietnamesePlayers.slice(0, 4).map((p) => (
                <StaggerItem key={p.slug}>
                  <PlayerCard player={summarize(p, today)} />
                </StaggerItem>
              ))}
            </Stagger>
            <Link href="/tay-vot" className="mt-6 inline-block font-semibold text-primary hover:underline">
              Xem tất cả tay vợt →
            </Link>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading eyebrow="Kết quả" title="Nhà vô địch mới nhất" />
            <Stagger className="grid gap-4 lg:grid-cols-3">
              {latestResults(3).map((t) => (
                <StaggerItem
                  key={t.slug}
                  className="relative overflow-hidden rounded-2xl border bg-card p-5 pt-7 shadow-sm"
                >
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-2 bg-linear-to-r ${levelTone(t.level).gradient}`}
                  />
                  <h3 className="text-lg font-bold">
                    <Link href={`/giai/${t.slug}`} className="hover:text-primary hover:underline">
                      {t.name} {t.season}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">{formatRange(t.start, t.end)}</p>
                  <dl className="mt-4 space-y-3 text-sm">
                    {t.results.map((r) => (
                      <div key={r.discipline}>
                        <dt className={`font-semibold ${disciplineTone(r.discipline).text}`}>{disciplineLabel[r.discipline]}</dt>
                        <dd className="font-semibold">
                          <PlayerNames players={r.champions} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </StaggerItem>
              ))}
            </Stagger>
            <SourceNote />
          </div>
        </section>

        <About />
        <Faq />
      </main>
      <SiteFooter />
      <MobileFollowBar />
    </>
  );
}
