import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { codeTest as t, share } from "../lib/code-test.ts";

// Telt de cijfers van /onderzoek/werken-kortingscodes na uit het bestand dat lezers daar kunnen downloaden.
const csv = readFileSync(new URL(`../public${t.csv}`, import.meta.url), "utf8").trim().split("\n");
const cells = (line: string) =>
  [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").replace(/""/g, '"'));
const head = cells(csv[0]);
const rows = csv.slice(1).map((line) => {
  const values = cells(line);
  return Object.fromEntries(head.map((h, i) => [h, values[i] ?? ""])) as Record<string, string>;
});
const outcome = "uitkomst_2026_12_24";
const tested = rows.filter((r) => r[outcome] !== "niet te testen");
const worked = rows.filter((r) => r[outcome] === "korting");
const days = (r: Record<string, string>) =>
  r.laatste_geslaagde_test_ervoor
    ? (Date.parse(t.date) - Date.parse(r.laatste_geslaagde_test_ervoor)) / 86400000
    : null;
const count = (f: (d: number | null) => boolean) => {
  const group = tested.filter((r) => f(days(r)));
  return { part: group.filter((r) => r[outcome] === "korting").length, of: group.length };
};

test("the outcome on the research page can be recounted from the public file", () => {
  assert.equal(rows.length, t.online);
  assert.equal(tested.length, t.tested);
  assert.equal(rows.length - tested.length, t.untested);
  assert.equal(worked.length, t.worked);
  assert.equal(rows.filter((r) => r[outcome] === "geen korting").length, t.failed);
  assert.equal(rows.filter((r) => r[outcome] === "zelfde korting zonder code").length, t.same);
  assert.equal(t.worked + t.failed + t.same, t.tested);
  const f = t.followUp;
  assert.equal(f.other + f.newsletter + f.offline + f.marked, t.failed);
  assert.equal(t.method.script + t.method.browser, t.tested);
  assert.equal(rows.filter((r) => r.meetwijze === "script in de winkelwagen").length, t.method.script);
  assert.equal(t.commission.part + t.commission.otherPart, t.worked);
  assert.equal(t.commission.of + t.commission.otherOf, t.tested);
});

test("the test date groups can be recounted from the public file", () => {
  assert.deepEqual(count((d) => d !== null && d <= 30), t.lastTest.month);
  assert.deepEqual(count((d) => d !== null && d > 30), t.lastTest.twoMonths);
  assert.deepEqual(count((d) => d === null), t.lastTest.never);
  assert(tested.every((r) => days(r) === null || days(r)! <= 30 || (days(r)! >= 61 && days(r)! <= 71)));
  assert.equal(tested.filter((r) => days(r) === 4).length, t.fourDays);
  assert.deepEqual([share(t.lastTest.month), share(t.lastTest.twoMonths), share(t.lastTest.never)], [97, 30, 14]);
});

test("the measured discounts can be recounted from the public file", () => {
  const values = worked.map((r) => Number(r.gemeten_korting_pct)).sort((a, b) => a - b);
  assert.equal(values.length, t.worked);
  assert.equal(values[values.length >> 1], t.median);
  const round = values.map(Math.round);
  assert.equal(round.filter((v) => v <= 10).length, t.atMostTen);
  assert.equal(round.filter((v) => v >= 20).length, t.twentyOrMore);
  const limits = [[0, 4], [5, 5], [6, 9], [10, 10], [11, 14], [15, 15], [20, 99]];
  assert.deepEqual(
    limits.map(([a, b]) => round.filter((v) => v >= a && v <= b).length),
    t.discounts.map(([, n]) => n),
  );
  assert.equal(t.discounts.reduce((sum, [, n]) => sum + n, 0), t.worked);
  // Bedragen en percentage in dezelfde regel horen bij elkaar.
  for (const r of worked) {
    if (!r.winkelwagen_zonder_code) continue;
    const pct = (1 - Number(r.winkelwagen_met_code) / Number(r.winkelwagen_zonder_code)) * 100;
    assert(Math.abs(pct - Number(r.gemeten_korting_pct)) < 0.1, r.webshop);
  }
});

test("the countries can be recounted from the public file", () => {
  const has = (r: Record<string, string>, field: string, land: string) => r[field].split(" ").includes(land);
  for (const [code, , part, of] of t.countries) {
    const yes = rows.filter((r) => has(r, "ook_korting_met_land", code)).length;
    const no = rows.filter((r) => has(r, "geen_korting_met_land", code)).length;
    assert.deepEqual([yes, yes + no], [part, of], code);
  }
  assert.equal(rows.filter((r) => r.ook_korting_met_land || r.geen_korting_met_land).length, t.countryShops);
});
