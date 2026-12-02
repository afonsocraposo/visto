import assert from "node:assert/strict";
import test from "node:test";
import { formatWatchTime } from "../src/features/stats/watchTime.ts";

test("Given no watch time, When formatted, Then it reads 0 min", () => {
  assert.equal(formatWatchTime(0), "0 min");
});

test("Given under an hour, When formatted, Then it shows minutes", () => {
  assert.equal(formatWatchTime(45), "45 min");
});

test("Given months, days and hours, When formatted, Then each unit is spelled out", () => {
  assert.equal(formatWatchTime((2 * 720 + 4 * 24 + 7) * 60 + 59), "2 months 4 days 7 h");
});

test("Given whole days, When formatted, Then empty units are left out", () => {
  assert.equal(formatWatchTime(24 * 60), "1 day");
  assert.equal(formatWatchTime(720 * 60 + 60), "1 month 1 h");
});
