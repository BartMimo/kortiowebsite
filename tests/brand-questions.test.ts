import assert from "node:assert/strict";
import test from "node:test";
import { brandQuestions, questionsFor } from "../lib/brand-questions.ts";
import { earnsCommission } from "../lib/brand-utils.ts";

test("extra vragen vervallen bij een andere code of na 90 dagen", () => {
  const now = new Date("2027-01-02T12:00:00Z");
  assert.equal(questionsFor({ name: "Blakely", code: "BLACK15" }, now).length, 2);
  assert.equal(questionsFor({ name: "Blakely", code: "ANDERS" }, now).length, 0);
  assert.equal(questionsFor({ name: "Blakely", code: "BLACK15" }, new Date("2027-05-01T12:00:00Z")).length, 0);
  for (const [slug, e] of Object.entries(brandQuestions))
    for (const q of e.items) assert(q.question.endsWith("?") && /[.]$/.test(q.answer), slug);
});

test("commissielinks worden herkend", () => {
  assert(earnsCommission("https://www.awin1.com/cread.php?awinmid=1&awinaffid=2&ued=x"));
  assert(earnsCommission("https://rkn3.net/c/?si=1&li=2&wi=3&ws="));
  assert(earnsCommission("https://www.vividgreen.nl/?ref=kortio"));
  assert(!earnsCommission("https://www.mrmarvis.com/nl") && !earnsCommission(null));
});
