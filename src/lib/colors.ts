import type { Discipline } from "./badminton";

type Tone = { solid: string; gradient: string; text: string };

const gold: Tone = {
  solid: "bg-brand-yellow text-brand-ink",
  gradient: "from-amber-300 to-yellow-500",
  text: "text-amber-700",
};
const rose: Tone = {
  solid: "bg-rose-600 text-white",
  gradient: "from-rose-500 to-red-600",
  text: "text-rose-700",
};
const orange: Tone = {
  solid: "bg-orange-700 text-white",
  gradient: "from-orange-400 to-orange-600",
  text: "text-orange-700",
};
const violet: Tone = {
  solid: "bg-violet-600 text-white",
  gradient: "from-violet-500 to-purple-700",
  text: "text-violet-700",
};
const blue: Tone = {
  solid: "bg-blue-600 text-white",
  gradient: "from-sky-400 to-blue-600",
  text: "text-blue-700",
};
const teal: Tone = {
  solid: "bg-teal-700 text-white",
  gradient: "from-emerald-400 to-teal-600",
  text: "text-teal-700",
};

/** Mỗi cấp giải một màu, dùng thống nhất trên toàn trang. */
const levels: Record<string, Tone> = {
  "World Tour Finals": gold,
  "Super 1000": rose,
  "Super 750": orange,
  "Super 500": violet,
  "Super 300": blue,
  "Super 100": teal,
};

const disciplines: Record<Discipline, Tone> = {
  MS: blue,
  WS: rose,
  MD: teal,
  WD: violet,
  XD: orange,
};

export const levelTone = (level: string) => levels[level] ?? teal;
export const disciplineTone = (d: Discipline | undefined) => (d ? disciplines[d] : teal);
