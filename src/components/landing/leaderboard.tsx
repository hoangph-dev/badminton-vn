import Link from "next/link";
import { PlayerPhoto } from "@/components/badminton/player-photo";
import { CountUp } from "@/components/motion/count-up";
import { GrowBar } from "@/components/motion/grow-bar";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { countryName, disciplinesOf } from "@/lib/badminton";
import { disciplineTone } from "@/lib/colors";
import { titleLeaders } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function Leaderboard() {
  const { season, leaders } = titleLeaders(6);
  if (!leaders.length) return null;
  const most = leaders[0].titles;
  return (
    <section className="bg-linear-to-br from-brand-ink via-[#0b2f3a] to-[#2a1458] py-16 text-white md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          dark
          eyebrow={`Bảng vàng ${season}`}
          title="Ai vô địch nhiều nhất?"
          description="Số danh hiệu BWF World Tour trong mùa, từ Super 100 đến World Tour Finals."
        />
        <Stagger as="ol" className="space-y-3">
          {leaders.map(({ player, titles, finals }, i) => (
            <StaggerItem as="li" key={player.slug}>
              <Link
                href={`/tay-vot/${player.slug}`}
                className="flex items-center gap-3 rounded-2xl bg-white/8 p-3 transition-colors hover:bg-white/15 sm:gap-5"
              >
                <span
                  className={`w-7 text-center text-2xl font-extrabold ${i === 0 ? "text-brand-yellow" : "text-white/60"}`}
                >
                  {i + 1}
                </span>
                <PlayerPhoto player={player} className="size-14 shrink-0 rounded-xl text-lg" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">
                    {player.name}{" "}
                    <span className="text-sm font-normal text-white/70">
                      {countryName(player.country)}
                    </span>
                  </p>
                  <div className="mt-2 h-3 rounded-full bg-white/10">
                    <GrowBar
                      percent={(titles / most) * 100}
                      className={`bg-linear-to-r ${disciplineTone(disciplinesOf(player)[0]).gradient}`}
                    />
                  </div>
                </div>
                <p className="w-20 shrink-0 text-right">
                  <CountUp value={titles} className="text-3xl font-extrabold text-brand-yellow" />
                  <span className="block text-xs text-white/70">/ {finals} chung kết</span>
                </p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
