import { test } from "node:test";
import assert from "node:assert/strict";
import {
  normalizeTag,
  tagCounts,
  checkPost,
  latestPostBy,
  localMediaRefs,
} from "./blog.mjs";

const good = (gh = "alice") => `---
title: "My journey"
github: ${gh}
cohort: 1
language: en
date: 2026-11-05
tags: [Claude Code, mcp]
---

## Start

${"word ".repeat(400)}

## Problems

Fixed it.
`;
const ctx = { filename: "alice-my-journey.md", builders: new Set(["alice"]) };

test("normalizeTag", () => {
  assert.equal(normalizeTag(" Claude Code "), "claude-code");
  assert.equal(normalizeTag("MCP!!"), "mcp");
  assert.equal(normalizeTag("ကျရှုံး"), "ကျရှုံး");
});

test("tagCounts sorts by use", () => {
  const posts = [
    { data: { tags: ["a", "b"] } },
    { data: { tags: ["b", "A"] } },
  ];
  assert.deepEqual(tagCounts(posts), [
    ["a", 2],
    ["b", 2],
  ]);
});

test("valid post passes", () => {
  const r = checkPost(good(), ctx);
  assert.deepEqual(r.problems, []);
});

test("template leftovers fail", () => {
  const t = `---
title: "x"
github: alice
cohort: 1
language: my
date: YYYY-MM-DD
tags: [a]
---
## One
<!-- hide -->
- **ဘာဖြစ်လဲ:**
See <link>
`;
  const r = checkPost(t, ctx);
  assert.ok(r.problems.some((p) => p.includes("template value")));
  assert.ok(r.problems.some((p) => p.includes("HTML comment")));
  assert.ok(r.problems.some((p) => p.includes("unfilled")));
  assert.ok(r.problems.some((p) => p.includes("raw HTML")));
});

test("wrong github / filename / no builder card", () => {
  // filename alice-* but github bob -> filename mismatch
  const cm = {
    filename: "alice-my-journey.md",
    builders: new Set(["bob", "alice"]),
  };
  assert.ok(
    checkPost(good("bob"), cm).problems.some((p) =>
      p.includes("filename must start"),
    ),
  );
  const c2 = { filename: "bob-x.md", builders: new Set(["alice"]) };
  assert.ok(
    checkPost(good("bob"), c2).problems.some((p) =>
      p.includes("does not exactly match your builder card"),
    ),
  );
});

test("secrets rejected", () => {
  const r = checkPost(
    good().replace("word ", "ghp_abcdefghijklmnopqrstu "),
    ctx,
  );
  assert.ok(r.problems.some((p) => p.includes("GitHub token")));
});

test("code blocks may show tags", () => {
  const r = checkPost(
    good().replace("Fixed it.", "```html\n<div>x</div>\n```"),
    ctx,
  );
  assert.deepEqual(r.problems, []);
});

test("latestPostBy picks the newest post for one author", () => {
  const p = (github, date) => ({ data: { github, date: new Date(date) } });
  const posts = [
    p("bob", "2026-01-01"),
    p("alice", "2026-03-01"),
    p("bob", "2026-05-01"),
  ];
  assert.equal(latestPostBy(posts, "bob").data.date.getUTCMonth(), 4);
  assert.equal(latestPostBy(posts, "alice").data.date.getUTCMonth(), 2);
  assert.equal(latestPostBy(posts, "carol"), undefined);
  assert.equal(latestPostBy([], "bob"), undefined);
});

test("more than 5 tags rejected", () => {
  const r = checkPost(
    good().replace("tags: [Claude Code, mcp]", "tags: [a, b, c, d, e, f]"),
    ctx,
  );
  assert.ok(r.problems.some((p) => p.includes("tags: max 5")));
});

test("builder set from frontmatter accepts exact card handle", () => {
  const text = good("FurryForWhat").replace(
    "github: FurryForWhat",
    "github: FurryForWhat",
  );
  // filename must start with the same handle
  const r = checkPost(text, {
    filename: "FurryForWhat-journey.md",
    builders: new Set(["FurryForWhat"]),
  });
  assert.deepEqual(r.problems, []);
});

test("case mismatch against card is rejected with match message", () => {
  const r = checkPost(good("furryforwhat"), {
    filename: "furryforwhat-x.md",
    builders: new Set(["FurryForWhat"]),
  });
  assert.ok(
    r.problems.some((p) => p.includes("exactly match your builder card")),
  );
});

test("missing tags key fails", () => {
  const r = checkPost(good().replace("tags: [Claude Code, mcp]\n", ""), ctx);
  assert.ok(r.problems.some((p) => p.includes("tags: add at least 1 tag")));
});

test("tags that normalize to empty fail", () => {
  const r = checkPost(
    good().replace("tags: [Claude Code, mcp]", 'tags: ["!!!"]'),
    ctx,
  );
  assert.ok(r.problems.some((p) => p.includes("tags: add at least 1 tag")));
});

test("markdown autolink is not raw HTML", () => {
  const r = checkPost(
    good().replace("Fixed it.", "See <https://example.com> for details."),
    ctx,
  );
  assert.deepEqual(r.problems, []);
});

test("image markdown is allowed", () => {
  const r = checkPost(
    good().replace("Fixed it.", "![debugging screen](/blog/alice/x.png)"),
    ctx,
  );
  assert.deepEqual(r.problems, []);
});

test("localMediaRefs extracts /blog/ targets only", () => {
  const body =
    "![a](/blog/alice/x.png) [v](/blog/alice/clip.mp4) ![ext](https://i.example/p.png) [p](/blog/alice/x.png)";
  assert.deepEqual(localMediaRefs(body), [
    "/blog/alice/x.png",
    "/blog/alice/clip.mp4",
  ]);
  assert.deepEqual(localMediaRefs("no media here"), []);
});
