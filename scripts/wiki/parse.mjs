// Đọc wikitext của Wikipedia tiếng Anh thành dữ liệu có cấu trúc.
// Các hàm ở đây thuần (không gọi mạng) để test được bằng `npm run data:test`.

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const LEVELS = [
  "World Tour Finals", "Super 1000", "Super 750", "Super 500", "Super 300", "Super 100",
];

export const DISCIPLINES = ["MS", "WS", "MD", "WD", "XD"];

/** Bỏ markup wiki, chỉ giữ chữ thuần. */
export function plain(text) {
  let s = text
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<ref[^>]*\/>/gi, "")
    .replace(/<ref[\s\S]*?(<\/ref>|$)/gi, "")
    .replace(/<br\s*\/?>[\s\S]*$/i, "");
  // {{nowrap|x}} giữ lại x, template khác thì bỏ
  s = s.replace(/\{\{\s*(?:nowrap|nobold|small)\s*\|([^{}]*)\}\}/gi, "$1");
  for (let prev; prev !== s; ) {
    prev = s;
    s = s.replace(/\{\{[^{}]*\}\}/g, "");
  }
  return s
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/'{2,}/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function slugify(text) {
  return text
    .replace(/[đĐ]/g, "d")
    .replace(/[øØ]/g, "o")
    .replace(/[æÆ]/g, "ae")
    .replace(/[łŁ]/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function iso(year, monthName, day) {
  const m = MONTHS.indexOf(monthName);
  if (m < 0) return null;
  const d = new Date(Date.UTC(year, m, Number(day)));
  return d.getUTCDate() === Number(day) ? d.toISOString().slice(0, 10) : null;
}

/** "6–11 January" | "27 January – 1 February" → { start, end } */
export function parseDateRange(text, year) {
  const m = plain(text).match(/^(\d{1,2})(?:\s+([A-Z][a-z]+))?\s*[–-]\s*(\d{1,2})\s+([A-Z][a-z]+)/);
  if (!m) return null;
  const start = iso(year, m[2] ?? m[4], m[1]);
  const end = iso(year, m[4], m[3]);
  return start && end && start <= end ? { start, end } : null;
}

/** "16 September 2025" ở bất kỳ đâu trong chuỗi → "2025-09-16" */
export function parseDate(text) {
  const m = text.match(/(\d{1,2})\s+([A-Z][a-z]+)\s+(\d{4})/);
  return m ? iso(Number(m[3]), m[2], m[1]) : null;
}

/** Các tay vợt trong một ô: {{flagicon|KOR}} [[Trang|Tên]] */
function parsePlayers(cell) {
  const out = [];
  const re = /\{\{flagicon\|([A-Z]{3})[^}]*\}\}\s*(?:\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|([^<|\n'{[]+))/g;
  for (const m of cell.matchAll(re)) {
    const name = plain(m[3] ?? m[2] ?? m[4]);
    if (name) out.push({ name, country: m[1], page: m[2]?.trim() ?? null });
  }
  return out;
}

function parseScore(text) {
  const raw = plain(text).replace(/(\d)-(\d)/g, "$1–$2");
  if (!raw) return null;
  if (/^walkover$/i.test(raw)) return "Đối thủ bỏ cuộc trước trận";
  const m = raw.match(/^(\d{1,2}–\d{1,2}(?:, \d{1,2}–\d{1,2}){0,4})\s*(\(retired\))?$/i);
  return m ? m[1] + (m[2] ? " (đối thủ bỏ cuộc)" : "") : null;
}

function field(block, name) {
  const m = block.match(new RegExp(`^\\*\\s*'''${name}:'''[ \\t]*(.*)$`, "m"));
  return m ? plain(m[1]) : "";
}

/** Trang "<năm> BWF World Tour" → danh sách giải. `skipped` là số mục không đọc được. */
export function parseSeason(wikitext, year) {
  const from = wikitext.search(/^==\s*Finals\s*==/m);
  if (from < 0) throw new Error(`Mùa ${year}: không tìm thấy mục Finals`);
  const rest = wikitext.slice(from);
  const to = rest.search(/^==\s*Statistics\s*==/m);
  const section = to < 0 ? rest : rest.slice(0, to);

  // Hai giải cùng tuần dùng chung một ô ngày, nên tách khối theo ô tên giải
  // rồi lấy ô ngày gần nhất phía trên.
  const dateCells = [...section.matchAll(/^\|\s*rowspan="?\d+"?\s*\|\s*(\d{1,2}[^\n]*)$/gm)];
  const starts = [...section.matchAll(/^\|[^\n]*rowspan[^\n]*\|\s*\n(?='''\[\[)/gm)];
  const expected = section.match(/^\*\s*'''Level:'''/gm)?.length ?? 0;
  const tournaments = [];

  starts.forEach((match, i) => {
    const block = section.slice(match.index, starts[i + 1]?.index ?? section.length);
    const dateCell = dateCells.findLast((d) => d.index < match.index);
    const dates = dateCell && parseDateRange(dateCell[1], year);
    const title = block.match(/^'''\[\[([^\]|]+)(?:\|([^\]]+))?\]\]'''(.*)$/m);
    const level = field(block, "Level");
    if (!dates || !title || !LEVELS.includes(level)) return;
    const name = plain(title[2] ?? title[1]).replace(/\s*\([^)]*\)$/, "");
    const page = title[3].match(/\[\[([^\]|]+)/)?.[1].trim() ?? null;
    const cancelled = /cancell?ed/i.test(title[3]);
    const venue = field(block, "Venue");
    const prize = Number(field(block, "Prize").replace(/[^\d]/g, "")) || null;

    const pairs = [
      ...block.matchAll(
        /^\|\s*('''[^\n]*''')\s*\n\|\s*([^\n]*)\n\|-[^\n]*\n\|\s*colspan="?2"?\s*\|\s*'''Score:'''([^\n]*)/gm,
      ),
    ];
    // Chỉ tin kết quả khi đủ 5 nội dung, vì thứ tự ô quyết định đó là nội dung nào.
    const results =
      pairs.length !== DISCIPLINES.length
        ? []
        : DISCIPLINES.flatMap((discipline, d) => {
            const size = d < 2 ? 1 : 2;
            const champions = parsePlayers(pairs[d][1]);
            const runnersUp = parsePlayers(pairs[d][2]);
            if (champions.length !== size || runnersUp.length !== size) return [];
            return [{ discipline, champions, runnersUp, score: parseScore(pairs[d][3]) }];
          });

    tournaments.push({
      slug: `${slugify(name)}-${year}`,
      name,
      season: year,
      ...dates,
      level,
      host: field(block, "Host"),
      venue: /^(tbc|tbd|tba|[–-])?$/i.test(venue) ? null : venue,
      prize,
      cancelled,
      page,
      results,
    });
  });
  return { tournaments, skipped: Math.max(0, expected - tournaments.length) };
}

/** Lấy tham số của {{Infobox badminton player}}, có tính tới ngoặc lồng nhau. */
export function parseInfobox(wikitext) {
  const start = wikitext.search(/\{\{\s*Infobox badminton player/i);
  if (start < 0) return null;
  let depth = 0;
  let part = "";
  const parts = [];
  for (let i = start; i < wikitext.length; i++) {
    const two = wikitext.slice(i, i + 2);
    if (two === "{{" || two === "[[") {
      depth++;
      part += two;
      i++;
    } else if (two === "}}" || two === "]]") {
      depth--;
      if (depth === 0) break;
      part += two;
      i++;
    } else if (wikitext[i] === "|" && depth === 1) {
      parts.push(part);
      part = "";
    } else part += wikitext[i];
  }
  parts.push(part);
  const box = {};
  for (const p of parts.slice(1)) {
    const eq = p.indexOf("=");
    if (eq > 0) box[p.slice(0, eq).trim()] = p.slice(eq + 1).trim();
  }
  return box;
}

/** Thứ hạng: "17" + ngày riêng, hoặc "70 (MD 28 September 2017)<br />33 (XD ...)". */
export function parseRankings(value = "", dateValue = "") {
  const valid = (r) => r.rank >= 1 && r.rank <= 2000 && r.date;
  const multi = [...value.matchAll(/(\d+)\s*\((MS|WS|MD|WD|XD)\b([^)]*)\)/g)]
    .map((m) => ({ rank: Number(m[1]), discipline: m[2], date: parseDate(m[3]) }))
    .filter(valid);
  if (multi.length) return multi;
  const single = value.match(/^(\d+)(?=\s*(?:$|<ref|\{\{))/);
  const one = {
    rank: Number(single?.[1]),
    discipline: dateValue.match(/^\(?(MS|WS|MD|WD|XD)\b/)?.[1] ?? null,
    date: parseDate(dateValue),
  };
  return valid(one) ? [one] : [];
}

function parseHeight(value = "") {
  const text = value.replace(/&nbsp;/g, " ");
  const m = text.match(/(\d\.\d{1,2})\s*m\b|m\s*=\s*(\d\.\d{1,2})|convert\|(\d\.\d{1,2})\|m/);
  const cm = text.match(/(\d{3})\s*cm|cm\s*=\s*(\d{3})/);
  const h = m ? Math.round(Number(m[1] ?? m[2] ?? m[3]) * 100) : Number(cm?.[1] ?? cm?.[2]);
  return h >= 140 && h <= 220 ? h : null;
}

function parseBirthDate(value = "") {
  const m = value.match(/\{\{\s*birth[ -]date[^|}]*((?:\|[^}]*)?)\}\}/i);
  const n = m?.[1].split("|").map((x) => x.trim()).filter((x) => /^\d+$/.test(x)).map(Number);
  return n?.length >= 3 && MONTHS[n[1] - 1] ? iso(n[0], MONTHS[n[1] - 1], n[2]) : null;
}

/** Bài viết về tay vợt → hồ sơ; null nếu bài không phải tay vợt cầu lông. */
export function parsePlayer(title, wikitext) {
  const box = parseInfobox(wikitext);
  if (!box) return null;
  const name = title.replace(/\s*\([^)]*\)$/, "");
  const record = box.career_record?.replace(/,/g, "").match(/(\d+)\s*wins?\s+(\d+)\s*loss/);
  const gender = wikitext.match(/\[\[Category:[^\]|]*\b(male|female) badminton players/i)?.[1];
  const image = plain(box.image ?? "").replace(/^(File|Image):/i, "");
  return {
    slug: slugify(name),
    name,
    page: title,
    country: plain(box.country ?? "") || null,
    gender:
      { male: "M", female: "F" }[gender?.toLowerCase()] ??
      { women: "F", men: "M" }[box.event?.match(/\b(women|men)'s/i)?.[1].toLowerCase()] ??
      null,
    birthDate: parseBirthDate(box.birth_date),
    birthPlace: plain(box.birth_place ?? "") || null,
    heightCm: parseHeight(box.height),
    handedness: { right: "R", left: "L" }[plain(box.handedness ?? "").toLowerCase()] ?? null,
    event: plain(box.event ?? "") || null,
    wins: record ? Number(record[1]) : null,
    losses: record ? Number(record[2]) : null,
    highest: parseRankings(box.highest_ranking, box.highest_ranking_date),
    current: parseRankings(box.current_ranking, box.current_ranking_date),
    retired: Boolean(plain(box.retired ?? "")),
    imageFile: /\.(jpe?g|png|webp)$/i.test(image) ? image : null,
  };
}
