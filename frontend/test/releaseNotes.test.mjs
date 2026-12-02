import assert from "node:assert/strict";
import test from "node:test";
import { releaseLine, releaseNotesFor } from "../src/features/whatsNew/releaseNotes.ts";

const changelog = `# Changelog

## [0.30.1](https://example.test/compare/v0.30.0...v0.30.1) (2026-12-02)


### Bug Fixes

* keep stats in sync ([#81](https://example.test/issues/81)) ([abc1234](https://example.test/commit/abc1234))

## [0.30.0](https://example.test/compare/v0.29.2...v0.30.0) (2026-12-01)


### Features

* **stats:** show time watched ([#80](https://example.test/issues/80)) ([def5678](https://example.test/commit/def5678))


### Bug Fixes

* fix a typo ([#79](https://example.test/issues/79)) ([0a1b2c3](https://example.test/commit/0a1b2c3))

## [0.29.2](https://example.test/compare/v0.29.1...v0.29.2) (2026-11-26)


### Bug Fixes

* older fix ([#78](https://example.test/issues/78)) ([cd0dffa](https://example.test/commit/cd0dffa))

## [0.28.2](https://example.test/compare/v0.28.1...v0.28.2) (2026-11-20)

`;

test("Given patch versions, When the release line is read, Then only major.minor counts", () => {
  assert.equal(releaseLine("0.30.1"), "0.30");
  assert.equal(releaseLine("1.0.0"), "1.0");
});

test("Given a patch on a minor line, When notes are read, Then the whole line shows newest first without links", () => {
  assert.deepEqual(releaseNotesFor(changelog, "0.30.1"), [
    { version: "0.30.1", sections: [{ title: "Bug Fixes", items: ["Keep stats in sync"] }] },
    {
      version: "0.30.0",
      sections: [
        { title: "Features", items: ["Stats: show time watched"] },
        { title: "Bug Fixes", items: ["Fix a typo"] },
      ],
    },
  ]);
});

test("Given a release with no visible changes, When notes are read, Then nothing is returned", () => {
  assert.deepEqual(releaseNotesFor(changelog, "0.28.2"), []);
});
