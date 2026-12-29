import assert from "node:assert/strict";
import { test } from "node:test";
import { parseDateRange, parsePlayer, parseRankings, parseSeason, plain, slugify } from "./parse.mjs";

const pair = (a, b, score) =>
  `|- valign="top"\n|'''${a}'''\n|${b}\n|-\n| colspan="2" | '''Score:''' ${score}\n`;
const p = (code, name) => `{{flagicon|${code}}} [[${name}]]`;
const results = (winner) =>
  [
    pair(p("KOR", winner), p("CHN", "Shi Yuqi"), "21–15, 24–22"),
    pair(p("KOR", "An Se-young"), p("CHN", "Wang Zhiyi"), "23–21, 6–1 (retired)"),
    pair(`${p("KOR", "A")}<br />${p("KOR", "B")}`, `${p("MAS", "C")}<br>${p("MAS", "D")}`, "21-19, 21-9"),
    pair(`${p("KOR", "A")}<br />${p("KOR", "B")}`, `${p("MAS", "C")}<br/>${p("MAS", "D")}`, "Walkover"),
    pair(`${p("KOR", "A")} <br />${p("KOR", "B")}`, `${p("MAS", "C")}<br />${p("MAS", "D")}`, "<script>"),
  ]
    .join("")
    .replace(/^\|- valign="top"\n/, "");
const event = (name, extra, level, body) =>
  `| bgcolor="#fff" rowspan="10" |\n'''[[${name} (badminton)|${name}]]''' ${extra}\n` +
  `*'''Host:''' [[Paris]], France\n*'''Venue:''' TBC\n*'''Level:''' ${level}\n*'''Prize:''' $950,000\n${body}`;

const season = `== Winners ==
== Finals ==
{| class="wikitable"
|- valign="top"
| rowspan="20" | 27 January – 1 February
${event("First Open", "([[2026 First Open|Draw]])", "Super 750", results("Kim A"))}|- valign="top"
${event("Second Open", "''(cancelled)''", "Super 100", "")}|- valign="top"
| rowspan="10" | 3–8 March
${event("Third Open", "", "Super 1000", results("Kim B"))}|}
== Statistics ==`;

test("hai giải dùng chung ô ngày được tách riêng, kết quả không lẫn", () => {
  const { tournaments, skipped } = parseSeason(season, 2026);
  assert.equal(skipped, 0);
  assert.deepEqual(
    tournaments.map((t) => [t.slug, t.start, t.end, t.cancelled, t.results.length]),
    [
      ["first-open-2026", "2026-01-27", "2026-02-01", false, 5],
      ["second-open-2026", "2026-01-27", "2026-02-01", true, 0],
      ["third-open-2026", "2026-03-03", "2026-03-08", false, 5],
    ],
  );
  const [first] = tournaments;
  assert.equal(first.prize, 950000);
  assert.equal(first.venue, null);
  assert.equal(first.results[0].champions[0].name, "Kim A");
  assert.deepEqual(first.results.map((r) => r.score), [
    "21–15, 24–22",
    "23–21, 6–1 (đối thủ bỏ cuộc)",
    "21–19, 21–9",
    "Đối thủ bỏ cuộc trước trận",
    null,
  ]);
});

test("giải không đọc được thì bị đếm là bỏ qua", () => {
  assert.equal(parseSeason(season.replace("Super 100\n", "Super 42\n"), 2026).skipped, 1);
  assert.throws(() => parseSeason("trang trống", 2026));
});

test("ngày tháng", () => {
  assert.deepEqual(parseDateRange("6–11 January", 2026), { start: "2026-01-06", end: "2026-01-11" });
  assert.equal(parseDateRange("30–35 January", 2026), null);
});

test("thứ hạng luôn đi kèm ngày", () => {
  assert.deepEqual(parseRankings("27", "22 December 2026"), [
    { rank: 27, discipline: null, date: "2026-12-22" },
  ]);
  assert.deepEqual(parseRankings("70 (MD 28 September 2017)<br />33 (XD 27 September 2018)"), [
    { rank: 70, discipline: "MD", date: "2017-09-28" },
    { rank: 33, discipline: "XD", date: "2018-09-27" },
  ]);
  assert.deepEqual(parseRankings("27", ""), []);
});

test("hồ sơ tay vợt", () => {
  const player = parsePlayer(
    "Tan Ning (badminton)",
    `{{Infobox badminton player\n| country = China\n| birth_date = {{birth date and age|df=y|2003|4|3}}\n| height = {{height|m=1.72}}\n| handedness = Right\n| event = Women's doubles\n| career_record = 1,186 wins, 103 losses\n| retired =\n}}`,
  );
  assert.equal(player.name, "Tan Ning");
  assert.equal(player.gender, "F");
  assert.equal(player.birthDate, "2003-04-03");
  assert.equal(player.heightCm, 172);
  assert.equal(player.wins, 1186);
  assert.equal(player.retired, false);
  assert.equal(parsePlayer("Paris", "Thành phố"), null);
});

test("giới tính lấy từ phân loại khi nội dung chỉ ghi đôi nam nữ", () => {
  const box = "{{Infobox badminton player\n| country = China\n| event = Mixed doubles\n}}";
  const gender = (extra) => parsePlayer("X", box + extra).gender;
  assert.equal(gender("[[Category:Chinese male badminton players]]"), "M");
  assert.equal(gender("[[Category:Chinese female badminton players]]"), "F");
  assert.equal(gender(""), null);
});

test("làm sạch chữ và đường dẫn", () => {
  assert.equal(plain("[[A|B]]<ref>x</ref> '''c'''<script>"), "B c");
  assert.equal(slugify("Đỗ Tuấn Đức"), "do-tuan-duc");
  assert.equal(slugify("Alexandra Bøje"), "alexandra-boje");
});
