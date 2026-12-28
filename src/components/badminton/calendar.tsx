"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TournamentCard, type TournamentSummary } from "./tournament-card";

const ALL = "Tất cả";

function Choices<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option}
          size="lg"
          variant={option === value ? "default" : "outline"}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className="rounded-full px-4"
        >
          {option}
        </Button>
      ))}
    </div>
  );
}

export function Calendar({
  tournaments,
  levels,
  defaultSeason,
}: {
  tournaments: TournamentSummary[];
  levels: string[];
  defaultSeason: number;
}) {
  const [season, setSeason] = useState(defaultSeason);
  const [level, setLevel] = useState(ALL);
  const [month, setMonth] = useState(ALL);

  const seasons = [...new Set(tournaments.map((t) => t.season))].sort((a, b) => b - a);
  const monthOf = (t: TournamentSummary) => `Tháng ${Number(t.start.slice(5, 7))}`;
  const inSeason = tournaments.filter((t) => t.season === season);
  const months = [...new Set(inSeason.map(monthOf))];
  // Đổi mùa có thể làm tháng đang chọn không còn giải nào.
  const activeMonth = months.includes(month) ? month : ALL;
  const list = inSeason.filter(
    (t) =>
      (level === ALL || t.level === level) && (activeMonth === ALL || monthOf(t) === activeMonth),
  );

  return (
    <>
      <div className="space-y-3">
        <Choices label="Mùa giải" options={seasons} value={season} onChange={setSeason} />
        <Choices label="Cấp giải" options={[ALL, ...levels]} value={level} onChange={setLevel} />
        <label className="flex items-center gap-3 text-sm font-medium">
          Tháng
          <select
            value={activeMonth}
            onChange={(e) => setMonth(e.target.value)}
            className="h-9 rounded-full border bg-card px-3"
          >
            {[ALL, ...months].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {list.length ? `${list.length} giải` : "Không có giải nào khớp bộ lọc."}
      </p>
      {months.map((m) => {
        const items = list.filter((t) => monthOf(t) === m);
        if (!items.length) return null;
        return (
          <section key={m} className="mt-8">
            <h2 className="mb-4 text-xl font-bold">
              {m}/{season}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((t) => (
                <TournamentCard key={t.slug} tournament={t} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
