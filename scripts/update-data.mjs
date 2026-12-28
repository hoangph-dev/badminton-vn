// Cập nhật src/data/generated/*.json từ Wikipedia. Chạy: npm run data:update
// Nguyên tắc: nguồn lỗi hoặc dữ liệu bất thường → giữ bản cũ và thoát mã 1 để GitHub báo lỗi.
import { readFile, writeFile } from "node:fs/promises";
import { parsePlayer, parseSeason, plain } from "./wiki/parse.mjs";

const OUT = new URL("../src/data/generated/", import.meta.url);
const API = "https://en.wikipedia.org/w/api.php";
const USER_AGENT = "badminton-calendar-updater/1.0";
const MAX_AUTO_PLAYERS = 80;
const HEARTBEAT_DAYS = 7;
const TOP_LEVELS = ["World Tour Finals", "Super 1000", "Super 750", "Super 500"];

// Luôn có mặt, dù không vào chung kết gần đây. Các tên khác được tìm tự động.
const PINNED = ["Lin Dan", "Lee Chong Wei", "Kento Momota", "Viktor Axelsen", "Chen Long"];
const VN_CATEGORIES = [
  "Category:Vietnamese male badminton players",
  "Category:Vietnamese female badminton players",
];

const problems = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: "json", formatversion: "2", maxlag: "5", ...params })}`;
  for (let attempt = 1; ; attempt++) {
    let wait = attempt * 5;
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(30_000),
      });
      wait = Math.min(Number(res.headers.get("retry-after")) || wait, 60);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error.info);
      await sleep(1000);
      return json;
    } catch (error) {
      if (attempt === 4) throw new Error(`Wikipedia: ${error.message}`);
      await sleep(wait * 1000);
    }
  }
}

/** Trả về Map: tên yêu cầu → { title, content } (đã theo redirect). */
async function fetchPages(titles) {
  const result = new Map();
  for (let i = 0; i < titles.length; i += 20) {
    const batch = titles.slice(i, i + 20);
    const { query } = await api({
      action: "query", prop: "revisions", rvprop: "content", rvslots: "main",
      redirects: "1", titles: batch.join("|"),
    });
    const alias = new Map(
      [...(query.normalized ?? []), ...(query.redirects ?? [])].map((r) => [r.from, r.to]),
    );
    const pages = new Map(query.pages.map((p) => [p.title, p]));
    for (const asked of batch) {
      let title = asked;
      for (let hop = 0; hop < 3 && alias.has(title); hop++) title = alias.get(title);
      const content = pages.get(title)?.revisions?.[0]?.slots.main.content;
      if (content) result.set(asked, { title, content });
    }
  }
  return result;
}

/** Chỉ lấy ảnh có giấy phép tự do, kèm tác giả và giấy phép để ghi nguồn. */
async function fetchImages(files) {
  const images = new Map();
  for (let i = 0; i < files.length; i += 40) {
    const { query } = await api({
      action: "query", prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "500",
      titles: files.slice(i, i + 40).map((f) => `File:${f}`).join("|"),
    });
    const alias = new Map((query.normalized ?? []).map((r) => [r.to, r.from]));
    for (const page of query.pages) {
      const info = page.imageinfo?.[0];
      const license = plain(info?.extmetadata?.LicenseShortName?.value ?? "");
      if (!info?.thumburl || !/^(CC0|CC BY|Public domain|KOGL Type 1)/i.test(license)) continue;
      const file = (alias.get(page.title) ?? page.title).replace(/^File:/, "");
      images.set(file, {
        url: info.thumburl,
        width: info.thumbwidth,
        height: info.thumbheight,
        author: plain(info.extmetadata.Artist?.value ?? "").slice(0, 80) || "Không rõ",
        license,
        source: info.descriptionurl,
      });
    }
  }
  return images;
}

async function readJson(name, fallback) {
  try {
    return JSON.parse(await readFile(new URL(name, OUT), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

const countResults = (list) => list.reduce((n, t) => n + t.results.length, 0);

async function updateTournaments(previous, now) {
  const year = now.getUTCFullYear();
  const years = [year, year + 1];
  // Tháng 1–2 vẫn đọc mùa trước để nhận kết quả bổ sung muộn; lần đầu thì lấy luôn.
  if (now.getUTCMonth() < 2 || !previous.length) years.unshift(year - 1);

  const bySeason = new Map(Map.groupBy(previous, (t) => t.season));
  const pages = await fetchPages(years.map((y) => `${y} BWF World Tour`));
  for (const y of years) {
    const page = pages.get(`${y} BWF World Tour`);
    const old = bySeason.get(y) ?? [];
    if (!page) {
      if (y === year || old.length) problems.push(`Không lấy được mùa ${y}`);
      continue;
    }
    try {
      const { tournaments, skipped } = parseSeason(page.content, y);
      const slugs = new Set(tournaments.map((t) => t.slug));
      if (tournaments.length < 20) throw new Error(`chỉ đọc được ${tournaments.length} giải`);
      if (skipped > 3) throw new Error(`${skipped} giải không đọc được`);
      if (slugs.size !== tournaments.length) throw new Error("trùng đường dẫn giải");
      if (tournaments.length < old.length * 0.8) throw new Error("số giải giảm bất thường");
      if (countResults(tournaments) < countResults(old) * 0.9) throw new Error("mất nhiều kết quả");
      if (skipped) console.warn(`Mùa ${y}: bỏ qua ${skipped} giải không đọc được`);
      bySeason.set(y, tournaments);
    } catch (error) {
      // Mùa sau thường chưa hoàn chỉnh nên chỉ coi là lỗi khi từng đọc được.
      if (y <= year || old.length) problems.push(`Mùa ${y}: ${error.message}`);
    }
  }
  return [...bySeason.values()].flat().sort((a, b) => a.start.localeCompare(b.start));
}

/** Người vào chung kết giải từ Super 500 trong 2 mùa gần nhất, nhiều lần nhất xếp trước. */
function finalists(tournaments) {
  const latest = Math.max(...tournaments.filter((t) => t.results.length).map((t) => t.season));
  const count = new Map();
  for (const t of tournaments) {
    if (t.season < latest - 1 || !TOP_LEVELS.includes(t.level)) continue;
    for (const r of t.results)
      for (const p of [...r.champions, ...r.runnersUp])
        if (p.page) count.set(p.page, (count.get(p.page) ?? 0) + 1);
  }
  return [...count]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, MAX_AUTO_PLAYERS)
    .map(([page]) => page);
}

async function updatePlayers(previous, tournaments) {
  const vietnamese = [];
  for (const cmtitle of VN_CATEGORIES) {
    const { query } = await api({
      action: "query", list: "categorymembers", cmtitle, cmnamespace: "0", cmlimit: "200",
    });
    vietnamese.push(...query.categorymembers.map((m) => m.title));
  }
  // Giữ người đã có để đường dẫn không biến mất khi họ rời danh sách chung kết.
  const wanted = [
    ...new Set([...vietnamese, ...PINNED, ...finalists(tournaments), ...previous.map((p) => p.page)]),
  ];
  const pages = await fetchPages(wanted);

  const bySlug = new Map();
  for (const asked of wanted) {
    const page = pages.get(asked);
    const parsed = page && parsePlayer(page.title, page.content);
    if (!parsed) continue;
    const existing = bySlug.get(parsed.slug);
    if (existing && existing.page !== parsed.page) continue;
    // `links`: các tên trang mà bảng kết quả có thể dùng để trỏ tới người này.
    const links = [...new Set([...(existing?.links ?? []), asked, page.title])].sort();
    bySlug.set(parsed.slug, { ...parsed, links });
  }
  for (const old of previous) if (!bySlug.has(old.slug)) bySlug.set(old.slug, old);

  const parsed = [...bySlug.values()].filter((p) => p.country && p.event);
  if (parsed.length < Math.max(20, previous.length * 0.9))
    throw new Error(`chỉ đọc được ${parsed.length} tay vợt`);

  const images = await fetchImages(parsed.map((p) => p.imageFile).filter(Boolean));
  return parsed
    .map(({ image: oldImage, ...p }) => ({
      ...p,
      image: images.get(p.imageFile?.replaceAll("_", " ")) ?? images.get(p.imageFile) ?? oldImage ?? null,
    }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

const now = new Date();
const oldTournaments = await readJson("tournaments.json", []);
const oldPlayers = await readJson("players.json", []);
const oldMeta = await readJson("meta.json", null);

let tournaments = oldTournaments;
let players = oldPlayers;
try {
  tournaments = await updateTournaments(oldTournaments, now);
} catch (error) {
  problems.push(`Lịch giải: ${error.message}`);
}
try {
  if (tournaments.length) players = await updatePlayers(oldPlayers, tournaments);
} catch (error) {
  problems.push(`Tay vợt: ${error.message}`);
}

const changed =
  JSON.stringify([tournaments, players]) !== JSON.stringify([oldTournaments, oldPlayers]);
const heartbeatDue =
  !oldMeta || now - new Date(oldMeta.checkedAt) > HEARTBEAT_DAYS * 86_400_000;

if (changed) {
  await writeFile(new URL("tournaments.json", OUT), JSON.stringify(tournaments, null, 1) + "\n");
  await writeFile(new URL("players.json", OUT), JSON.stringify(players, null, 1) + "\n");
}
// checkedAt chỉ tiến khi mọi nguồn đều ổn, để trang cảnh báo được dữ liệu cũ.
if (!problems.length && (changed || heartbeatDue))
  await writeFile(
    new URL("meta.json", OUT),
    JSON.stringify({ checkedAt: now.toISOString() }, null, 1) + "\n",
  );

console.log(
  `${tournaments.length} giải, ${countResults(tournaments)} kết quả, ${players.length} tay vợt` +
    (changed ? " – có thay đổi" : " – không đổi"),
);
if (problems.length) {
  for (const p of problems) console.error(`LỖI: ${p}`);
  process.exitCode = 1;
}
