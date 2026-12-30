"use client";

import { RotateCcw, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  disciplineLabel,
  searchKey,
  type Discipline,
  type PlayerSummary,
} from "@/lib/badminton";
import { PlayerCard } from "./player-card";

type Option = { value: string; label: string };

// Bộ lọc nằm trên URL: gửi link được, và bấm Back từ trang hồ sơ vẫn giữ nguyên.
const FILTERS = {
  "gioi-tinh": (p: PlayerSummary, v: string) => p.gender === (v === "nu" ? "F" : "M"),
  "quoc-gia": (p: PlayerSummary, v: string) => searchKey(p.country) === v,
  "noi-dung": (p: PlayerSummary, v: string) => p.disciplines.includes(v as Discipline),
  hang: (p: PlayerSummary, v: string) => p.rank !== null && p.rank.rank <= Number(v),
  "tay-thuan": (p: PlayerSummary, v: string) => p.handedness === (v === "trai" ? "L" : "R"),
  "trang-thai": (p: PlayerSummary, v: string) => p.retired === (v === "giai-nghe"),
};
type FilterKey = keyof typeof FILTERS;
const filterKeys = Object.keys(FILTERS) as FilterKey[];

const byName = (a: PlayerSummary, b: PlayerSummary) => a.name.localeCompare(b.name, "vi");
const SORTS: Record<string, { label: string; compare: typeof byName }> = {
  hang: {
    label: "Thứ hạng hiện tại",
    compare: (a, b) =>
      (a.rank?.rank ?? 9999) - (b.rank?.rank ?? 9999) ||
      (a.best ?? 9999) - (b.best ?? 9999) ||
      byName(a, b),
  },
  "danh-hieu": {
    label: "Nhiều danh hiệu nhất",
    compare: (a, b) => b.titles - a.titles || byName(a, b),
  },
  tre: {
    label: "Trẻ nhất",
    compare: (a, b) => (b.birthDate ?? "").localeCompare(a.birthDate ?? "") || byName(a, b),
  },
  ten: { label: "Tên A–Z", compare: byName },
};
const DEFAULT_SORT = "hang";

const GENDERS: Option[] = [
  { value: "nam", label: "Nam" },
  { value: "nu", label: "Nữ" },
];
const DISCIPLINES: Option[] = (Object.keys(disciplineLabel) as Discipline[]).map((d) => ({
  value: d,
  label: disciplineLabel[d],
}));

function Chips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {[{ value: "", label: "Tất cả" }, ...options].map((o) => (
        <Button
          key={o.value}
          size="lg"
          variant={o.value === value ? "default" : "outline"}
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className="px-4"
        >
          {o.label}
        </Button>
      ))}
    </div>
  );
}

function Select({
  label,
  options,
  value,
  onChange,
  all = "Tất cả",
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  all?: string | null;
}) {
  return (
    <label className="text-sm font-semibold">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 block h-10 w-full rounded-lg border border-input bg-card px-3 font-normal"
      >
        {all !== null && <option value="">{all}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function PlayerGrid({ players }: { players: PlayerSummary[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {players.map((p, i) => (
        <div key={p.slug} className="card-in h-full" style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}>
          <PlayerCard player={p} />
        </div>
      ))}
    </div>
  );
}

export const sortByRank = (players: PlayerSummary[]) =>
  players.toSorted(SORTS[DEFAULT_SORT].compare);

export function PlayerExplorer({ players }: { players: PlayerSummary[] }) {
  const params = useSearchParams();
  // Ô tìm kiếm giữ state riêng để bộ gõ tiếng Việt không bị gián đoạn.
  const [query, setQuery] = useState(params.get("tim") ?? "");

  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(searchTimer.current), []);

  const get = (key: string) => params.get(key) ?? "";
  const write = (next: URLSearchParams) => {
    const text = next.toString();
    window.history.replaceState(null, "", text ? `?${text}` : window.location.pathname);
  };
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    write(next);
  };

  const countries = [...new Set(players.map((p) => p.country))]
    .map((name) => ({
      value: searchKey(name),
      name,
      count: players.filter((p) => p.country === name).length,
    }))
    .sort(
      (a, b) =>
        Number(b.name === "Việt Nam") - Number(a.name === "Việt Nam") || b.count - a.count,
    )
    .map(({ value, name, count }) => ({ value, label: `${name} (${count})` }));

  const sort = get("sap-xep") in SORTS ? get("sap-xep") : DEFAULT_SORT;
  const words = searchKey(query).split(/\s+/).filter(Boolean);
  const active = filterKeys.filter((key) => get(key));
  const list = players
    .filter(
      (p) =>
        words.every((w) => searchKey(p.name).includes(w)) &&
        active.every((key) => FILTERS[key](p, get(key))),
    )
    .sort(SORTS[sort].compare);

  const select = (key: FilterKey) => ({
    value: get(key),
    onChange: (value: string) => set(key, value),
  });

  return (
    <>
      <div className="space-y-4 rounded-2xl border bg-card p-4 md:p-6">
        <div className="relative">
          <Search
            aria-hidden
            className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            aria-label="Tìm tay vợt"
            placeholder="Tìm tên, không cần gõ dấu"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              // Chờ gõ xong mới đổi URL, để mỗi phím không bị tính là một lượt xem trang.
              const text = e.target.value.trim();
              clearTimeout(searchTimer.current);
              searchTimer.current = setTimeout(() => set("tim", text), 600);
            }}
            className="h-12 w-full rounded-lg border border-input bg-card pl-12 pr-4 text-base outline-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-brand-yellow"
          />
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:justify-between">
          <Chips label="Giới tính" options={GENDERS} {...select("gioi-tinh")} />
          <Chips label="Nội dung" options={DISCIPLINES} {...select("noi-dung")} />
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <Select label="Quốc gia" options={countries} {...select("quoc-gia")} />
          <Select
            label="Thứ hạng"
            options={["10", "20", "50"].map((n) => ({ value: n, label: `Top ${n}` }))}
            {...select("hang")}
          />
          <Select
            label="Tay thuận"
            options={[
              { value: "phai", label: "Tay phải" },
              { value: "trai", label: "Tay trái" },
            ]}
            {...select("tay-thuan")}
          />
          <Select
            label="Trạng thái"
            options={[
              { value: "thi-dau", label: "Đang thi đấu" },
              { value: "giai-nghe", label: "Đã giải nghệ" },
            ]}
            {...select("trang-thai")}
          />
          <Select
            label="Sắp xếp"
            all={null}
            options={Object.entries(SORTS).map(([value, { label }]) => ({ value, label }))}
            value={sort}
            onChange={(v) => set("sap-xep", v === DEFAULT_SORT ? "" : v)}
          />
        </div>
      </div>

      <div className="my-6 flex min-h-9 items-center justify-between gap-4">
        <p aria-live="polite" className="font-semibold">
          {list.length ? `${list.length} tay vợt` : "Không có tay vợt nào khớp bộ lọc."}
        </p>
        {(active.length > 0 || query) && (
          <Button
            variant="outline"
            size="lg"
            className="px-4"
            onClick={() => {
              clearTimeout(searchTimer.current);
              setQuery("");
              write(new URLSearchParams(sort === DEFAULT_SORT ? "" : { "sap-xep": sort }));
            }}
          >
            <RotateCcw /> Xóa bộ lọc
          </Button>
        )}
      </div>
      <PlayerGrid players={list} />
    </>
  );
}
