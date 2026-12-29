import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/motion/count-up";
import { Rally } from "@/components/motion/rally";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { site } from "@/data/site";
import { daysBetween, formatRange, placeName, type Tournament } from "@/lib/badminton";
import { levelTone } from "@/lib/colors";
import { totals } from "@/lib/data";
import { LogoMark } from "./logo";

const stats: [string, number][] = [
  ["Giải đấu", totals.tournaments],
  ["Chung kết", totals.finals],
  ["Tay vợt", totals.players],
  ["Quốc gia", totals.countries],
];

export function Hero({ tournament: t, today }: { tournament?: Tournament; today: string }) {
  const days = t ? daysBetween(today, t.start) : 0;
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <Rally />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr] md:py-24">
        <Stagger immediate stagger={0.12} delayChildren={0.05}>
          <StaggerItem>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-6xl">
              Theo dõi cầu lông BWF <span className="text-brand-yellow">bằng tiếng Việt.</span>
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-5 max-w-xl text-lg text-brand-mist">{site.description}</p>
          </StaggerItem>
          <StaggerItem>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-12 bg-white px-6 text-base font-bold text-brand-ink hover:bg-brand-mist"
              >
                <Link href="/lich-dau">
                  Xem lịch đấu <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 border-brand-deep bg-brand-deep px-6 text-base text-white hover:border-white hover:text-white"
              >
                <a href={site.tiktok.url} target="_blank" rel="noopener noreferrer">
                  Xem highlight trên TikTok
                </a>
              </Button>
            </div>
          </StaggerItem>
          <StaggerItem>
            <dl className="mt-10 grid max-w-lg grid-cols-4 gap-3">
              {stats.map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-xs text-brand-mist sm:text-sm">{label}</dt>
                  <dd>
                    <CountUp value={value} className="text-2xl font-extrabold sm:text-4xl" />
                  </dd>
                </div>
              ))}
            </dl>
          </StaggerItem>
        </Stagger>
        <Reveal immediate direction="scale" delay={0.2}>
          {t ? (
            <Link
              href={`/giai/${t.slug}`}
              className="court-inset block rounded-2xl bg-brand-yellow p-7 text-brand-ink transition-transform duration-300 hover:-rotate-1 md:p-9"
            >
              <p className="flex flex-wrap items-center gap-2 font-semibold">
                {days > 0 ? "Giải tiếp theo" : "Đang diễn ra"}
                <span className={`rounded-md px-2.5 py-0.5 text-sm font-bold ${levelTone(t.level).solid}`}>
                  {t.level}
                </span>
              </p>
              <h2 className="mt-2 text-3xl font-extrabold">
                {t.name} {t.season}
              </h2>
              {days > 0 && (
                <p className="mt-4">
                  <CountUp value={days} className="text-8xl font-extrabold leading-none tracking-tighter" />{" "}
                  <span className="text-xl font-bold">ngày nữa</span>
                </p>
              )}
              <p className="mt-5 flex items-center gap-2 font-medium">
                <CalendarDays className="size-5 shrink-0" /> {formatRange(t.start, t.end)}
              </p>
              <p className="mt-2 flex items-center gap-2 font-medium">
                <MapPin className="size-5 shrink-0" /> {placeName(t.host)}
              </p>
            </Link>
          ) : (
            <LogoMark className="mx-auto size-60" />
          )}
        </Reveal>
      </div>
    </section>
  );
}
