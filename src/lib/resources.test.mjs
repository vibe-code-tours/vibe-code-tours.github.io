import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { resourceManifest, checkResourceFiles } from "./resources.mjs";

const publicDir = path.resolve(import.meta.dirname, "../../public");

test("manifest has chapter-0 … chapter-8, 4 ops, topics, and ≥23 guides", () => {
  const ids = resourceManifest.map((e) => e.id);
  for (let n = 0; n <= 8; n++) assert.ok(ids.includes(`chapter-${n}`));
  for (const id of ["git-flow", "cicd", "github-project", "team-ops"])
    assert.ok(ids.includes(id));
  for (const id of ["9router", "routers"]) {
    const e = resourceManifest.find((x) => x.id === id);
    assert.ok(e, `missing topic ${id}`);
    assert.equal(e.category, "topics");
    assert.equal(e.files.length, 4, `${id} files`);
  }
  const guideFiles = resourceManifest
    .filter((e) => e.category === "guides")
    .flatMap((e) => e.files);
  assert.ok(guideFiles.length >= 23, `guide files: ${guideFiles.length}`);
  assert.ok(guideFiles.every((f) => f.href.startsWith("/decks/guides/")));
});

test("ids unique; every href starts with /decks/; entry fields complete", () => {
  const ids = new Set();
  for (const e of resourceManifest) {
    assert.ok(!ids.has(e.id), `duplicate id ${e.id}`);
    ids.add(e.id);
    assert.ok(e.title.en && e.title.my && e.desc.en && e.desc.my);
    assert.ok(e.files.length >= 1);
    for (const f of e.files) {
      assert.ok(f.href.startsWith("/decks/"), f.href);
      assert.ok(["en", "my"].includes(f.lang));
      assert.ok(["html", "pdf"].includes(f.format));
    }
  }
});

test("chapter entries carry html+pdf in both langs", () => {
  for (let n = 0; n <= 8; n++) {
    const e = resourceManifest.find((x) => x.id === `chapter-${n}`);
    const sig = e.files.map((f) => `${f.lang}:${f.format}`).sort();
    assert.deepEqual(sig, ["en:html", "en:pdf", "my:html", "my:pdf"]);
  }
});

test("checkResourceFiles reports nothing when all files exist", () => {
  assert.deepEqual(checkResourceFiles(publicDir), []);
});

test("checkResourceFiles reports a missing file", () => {
  const bogus = checkResourceFiles("/nonexistent-dir-for-test");
  assert.ok(bogus.length === resourceManifest.flatMap((e) => e.files).length);
  assert.ok(bogus.every((h) => h.startsWith("/decks/")));
});
