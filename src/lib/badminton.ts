// Kiểu dữ liệu và hàm hiển thị dùng chung cho server lẫn client (không import JSON ở đây).

export type Discipline = "MS" | "WS" | "MD" | "WD" | "XD";

export type PlayerRef = { name: string; country: string; page: string | null };

export type Result = {
  discipline: Discipline;
  champions: PlayerRef[];
  runnersUp: PlayerRef[];
  score: string | null;
};

export type Tournament = {
  slug: string;
  name: string;
  season: number;
  start: string;
  end: string;
  level: string;
  host: string;
  venue: string | null;
  prize: number | null;
  cancelled: boolean;
  page: string | null;
  results: Result[];
};

export type Ranking = { rank: number; discipline: Discipline | null; date: string };

export type PlayerImage = {
  url: string;
  width: number;
  height: number;
  author: string;
  license: string;
  source: string;
};

export type Player = {
  slug: string;
  name: string;
  page: string;
  links: string[];
  country: string;
  birthDate: string | null;
  birthPlace: string | null;
  heightCm: number | null;
  handedness: "L" | "R" | null;
  event: string;
  wins: number | null;
  losses: number | null;
  highest: Ranking[];
  current: Ranking[];
  retired: boolean;
  imageFile: string | null;
  image: PlayerImage | null;
};

export type Status = "live" | "upcoming" | "finished" | "cancelled";

export const statusLabel: Record<Status, string> = {
  live: "Đang diễn ra",
  upcoming: "Sắp diễn ra",
  finished: "Đã kết thúc",
  cancelled: "Đã hủy",
};

export const disciplineLabel: Record<Discipline, string> = {
  MS: "Đơn nam",
  WS: "Đơn nữ",
  MD: "Đôi nam",
  WD: "Đôi nữ",
  XD: "Đôi nam nữ",
};

const countries: Record<string, string> = {
  Australia: "Úc",
  China: "Trung Quốc",
  Denmark: "Đan Mạch",
  England: "Anh",
  Finland: "Phần Lan",
  France: "Pháp",
  Germany: "Đức",
  "Hong Kong": "Hồng Kông",
  India: "Ấn Độ",
  Japan: "Nhật Bản",
  Macau: "Ma Cao",
  "Republic of China (Taiwan)": "Đài Bắc Trung Hoa",
  "South Korea": "Hàn Quốc",
  Spain: "Tây Ban Nha",
  Switzerland: "Thụy Sĩ",
  Taiwan: "Đài Bắc Trung Hoa",
  Thailand: "Thái Lan",
  "United Arab Emirates": "UAE",
  "United States": "Mỹ",
  Vietnam: "Việt Nam",
};

export const countryName = (name: string) => countries[name] ?? name;

/** "Paris, France" → "Paris, Pháp" */
export function placeName(place: string): string {
  if (!place || /^(tbc|tbd|tba)$/i.test(place)) return "Chưa công bố";
  const parts = place.split(", ");
  return [...parts.slice(0, -1), countryName(parts[parts.length - 1])].join(", ");
}

/** "Men's & mixed doubles" → "Đôi nam, đôi nam nữ" */
export function eventName(event: string): string {
  const gender = /women/i.test(event) ? "nữ" : /men/i.test(event) ? "nam" : null;
  const out: string[] = [];
  if (gender && /singles/i.test(event)) out.push(`đơn ${gender}`);
  if (gender && /doubles/i.test(event)) out.push(`đôi ${gender}`);
  if (/mixed/i.test(event)) out.push("đôi nam nữ");
  const text = out.join(", ") || event;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD. */
export const todayInVietnam = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());

export const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);

/** Thứ hạng cũ hơn mức này không còn được gọi là "hiện tại". */
const CURRENT_RANK_DAYS = 90;
export const isCurrentRank = (r: Ranking, today: string) =>
  daysBetween(r.date, today) <= CURRENT_RANK_DAYS;

export function statusOf(t: Tournament, today: string): Status {
  if (t.cancelled) return "cancelled";
  if (today < t.start) return "upcoming";
  return today <= t.end ? "live" : "finished";
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}/${m}/${y}`;
}

export function formatRange(start: string, end: string): string {
  const [y1, m1, d1] = start.split("-").map(Number);
  const [y2, m2, d2] = end.split("-").map(Number);
  if (y1 !== y2) return `${formatDate(start)} – ${formatDate(end)}`;
  return m1 === m2 ? `${d1}–${d2}/${m2}/${y2}` : `${d1}/${m1} – ${d2}/${m2}/${y2}`;
}

export const formatPrize = (usd: number) => `${usd.toLocaleString("vi-VN")} USD`;

export const wikiUrl = (page: string) =>
  `https://en.wikipedia.org/wiki/${encodeURIComponent(page.replaceAll(" ", "_"))}`;
