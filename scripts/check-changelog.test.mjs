/**
 * scripts/check-changelog.mjs, run for real against scratch folders: CI fails when CHANGELOG.md has no entry,
 * or an empty one, for the version in manifest.json, so a version change can't ship without its notes.
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";

const REPO = path.resolve(import.meta.dirname, "..");
let dir;
beforeEach(() => {
  dir = mkdtempSync(path.join(tmpdir(), "changelog-"));
  writeFileSync(path.join(dir, "manifest.json"), JSON.stringify({ version: "0.2.0" }));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const check = (changelog) => {
  if (changelog !== undefined) writeFileSync(path.join(dir, "CHANGELOG.md"), changelog);
  return spawnSync("node", [path.join(REPO, "scripts/check-changelog.mjs"), "--dir", dir], { encoding: "utf8" });
};

describe("check-changelog", () => {
  it("passes when the manifest's version has an entry", () => {
    assert.equal(check("# Changelog\n\n## [0.2.0] - 2026-12-01\n\n- New thing.\n\n## [0.1.0]\n\n- First.\n").status, 0);
    assert.equal(check("# Changelog\n\n## 0.2.0\n- New thing.\n").status, 0);
  });

  it("fails when the version was bumped without an entry", () => {
    const r = check("# Changelog\n\n## [0.1.0]\n\n- First.\n");
    assert.equal(r.status, 1);
    assert.match(r.stderr, new RegExp("no entry for 0.2.0"));
  });

  it("fails on an empty entry, and does not match a longer version", () => {
    assert.equal(check("# Changelog\n\n## [0.2.0]\n\n[0.2.0]: https://example.com\n\n## [0.1.0]\n- First.\n").status, 1);
    assert.equal(check("# Changelog\n\n## [0.2.01]\n- Other.\n").status, 1);
  });

  it("fails when there is no CHANGELOG.md", () => {
    assert.equal(check().status, 1);
  });
});
