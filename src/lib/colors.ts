import type { Discipline } from "./badminton";

/** `solid`: mảng màu đặc kèm màu chữ đọc được trên nó. `text`: chữ màu trên nền sáng. */
type Tone = { solid: string; text: string };

const yellow: Tone = { solid: "bg-brand-yellow text-brand-ink", text: "text-ochre" };
const tomato: Tone = { solid: "bg-tomato text-white", text: "text-tomato" };
const plum: Tone = { solid: "bg-plum text-white", text: "text-plum" };
const sea: Tone = { solid: "bg-sea text-white", text: "text-sea" };
const court: Tone = { solid: "bg-brand text-white", text: "text-brand" };
const sage: Tone = { solid: "bg-sage text-white", text: "text-sage" };
const ochre: Tone = { solid: "bg-ochre text-white", text: "text-ochre" };

/** Cấp giải càng cao màu càng nổi. */
const levels: Record<string, Tone> = {
  "World Tour Finals": yellow,
  "Super 1000": tomato,
  "Super 750": plum,
  "Super 500": sea,
  "Super 300": court,
  "Super 100": sage,
};

const disciplines: Record<Discipline, Tone> = {
  MS: sea,
  WS: tomato,
  MD: court,
  WD: plum,
  XD: ochre,
};

export const levelTone = (level: string) => levels[level] ?? sage;
export const disciplineTone = (d: Discipline | undefined) => (d ? disciplines[d] : sage);
