// CI gate for blog posts (src/content/blog). Rules: src/lib/blog.mjs.
// Fails the build when a post breaks the publish checklist.
// Walks recursively — the content loader globs **/, so nested files publish too.
import fs from "node:fs";
import path from "node:path";
import {
  checkPost,
  splitFrontmatter,
  localMediaRefs,
} from "../src/lib/blog.mjs";

const root = path.resolve(import.meta.dirname, "..");
const dir = path.join(root, "src/content/blog");
const buildersDir = path.join(root, "src/content/builders");

// All .md files under base, excluding `_`-prefixed, as paths relative to base.
const walk = (base, dir = base) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const abs = path.join(dir, e.name);
        if (e.isDirectory()) return walk(base, abs);
        if (!e.name.endsWith(".md") || e.name.startsWith("_")) return [];
        return [path.relative(base, abs).split(path.sep).join("/")];
      })
    : [];

// Canonical builder handles = frontmatter `github` (same value the card id,
// byline anchor and latestPostBy use). Identity itself is validated by
// validate:builders, which CI runs first.
const builders = new Set(
  walk(buildersDir).flatMap((rel) => {
    const text = fs.readFileSync(path.join(buildersDir, rel), "utf8");
    const { fm, error } = splitFrontmatter(text);
    if (error || typeof fm?.github !== "string" || !fm.github.trim()) return [];
    return [fm.github.trim()];
  }),
);

let failed = 0;
const files = walk(dir);

for (const file of files) {
  const text = fs.readFileSync(path.join(dir, file), "utf8");
  const { problems, warnings } = checkPost(text, { filename: file, builders });

  // Local media: every ](/blog/…) target must exist under public/.
  const { body } = splitFrontmatter(text);
  for (const ref of localMediaRefs(body ?? "")) {
    if (!fs.existsSync(path.join(root, "public", ref)))
      problems.push(`missing media file: ${ref}`);
  }

  for (const w of warnings) console.warn(`  warn  ${file}: ${w}`);
  if (problems.length) {
    failed++;
    for (const p of problems) console.error(`  FAIL  ${file}: ${p}`);
  }
}

console.log(`blog: ${files.length} post(s), ${failed} failing`);
process.exit(failed ? 1 : 0);
