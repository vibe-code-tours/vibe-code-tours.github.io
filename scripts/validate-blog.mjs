// CI gate for blog posts (src/content/blog). Rules: src/lib/blog.mjs.
// Fails the build when a post breaks the publish checklist.
import fs from "node:fs";
import path from "node:path";
import { checkPost } from "../src/lib/blog.mjs";

const root = path.resolve(import.meta.dirname, "..");
const dir = path.join(root, "src/content/blog");
const buildersDir = path.join(root, "src/content/builders");

// Builder filenames (identity itself is validated by validate:builders, which CI runs first).
const builders = new Set(
  fs
    .readdirSync(buildersDir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => f.replace(/\.md$/, "")),
);

let failed = 0;
const files = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_"))
  : [];

for (const file of files) {
  const text = fs.readFileSync(path.join(dir, file), "utf8");
  const { problems, warnings } = checkPost(text, { filename: file, builders });
  for (const w of warnings) console.warn(`  warn  ${file}: ${w}`);
  if (problems.length) {
    failed++;
    for (const p of problems) console.error(`  FAIL  ${file}: ${p}`);
  }
}

console.log(`blog: ${files.length} post(s), ${failed} failing`);
process.exit(failed ? 1 : 0);
