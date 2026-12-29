import Link from "next/link";
import { PlayerPhoto } from "@/components/badminton/player-photo";
import { CountUp } from "@/components/motion/count-up";
import { GrowBar } from "@/components/motion/grow-bar";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { countryName } from "@/lib/badminton";
import { titleLeaders } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function Leaderboard() {
  const { season, leaders } = titleLeaders(6);
  if (!leaders.length) return null;
  const most = leaders[0].titles;
  return (
    <section className="bg-brand-ink py-16 text-white md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          dark
          eyebrow={`Bảng vàng ${season}`}
          title="Ai vô địch nhiều nhất?"
          description="Số danh hiệu BWF World Tour trong mùa, từ Super 100 đến World Tour Finals."
        />
        <Stagger as="ol" className="divide-y divide-ink-line border-y border-ink-line">
          {leaders.map(({ player, titles, finals }, i) => (
            <StaggerItem as="li" key={player.slug}>
              <Link
                href={`/tay-vot/${player.slug}`}
                className="flex items-center gap-3 py-4 transition-[padding,background-color] duration-300 hover:bg-ink-line hover:px-4 sm:gap-5"
              >
                <span
                  className={`w-7 text-center text-2xl font-extrabold ${i === 0 ? "text-brand-yellow" : "text-brand-mist"}`}
                >
                  {i + 1}
                </span>
                <PlayerPhoto player={player} className="size-14 shrink-0 rounded-lg text-lg [--court-radius:var(--radius)]" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">
                    {player.name}{" "}
                    <span className="text-sm font-normal text-brand-mist">
                      {countryName(player.country)}
                    </span>
                  </p>
                  <div className="mt-2 h-3 bg-ink-line">
                    <GrowBar
                      percent={(titles / most) * 100}
                      className={`rounded-none ${i === 0 ? "bg-brand-yellow" : "bg-brand-line"}`}
                    />
                  </div>
                </div>
                <p className="w-20 shrink-0 text-right">
                  <CountUp value={titles} className="text-3xl font-extrabold text-brand-yellow" />
                  <span className="block text-xs text-brand-mist">/ {finals} chung kết</span>
                </p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
