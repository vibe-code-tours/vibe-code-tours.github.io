// Sync chapter/ops/topic/guide decks from the curriculum repo into public/decks/.
// Local-only (sources unavailable in CI): run after re-rendering decks, then commit.
// Source map mirrors docs/superpowers/specs/2026-12-03-resources-downloads-design.md.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const outDir = path.resolve(import.meta.dirname, "../public/decks");

const SOURCES = {};

// Chapter decks: chapter-0..8, EN + MY, html + pdf.
for (let n = 0; n <= 8; n++) {
  for (const suffix of ["", "-my"]) {
    for (const ext of ["html", "pdf"]) {
      const name = `chapter-${n}${suffix}.${ext}`;
      SOURCES[name] = `slides/dist/${name}`;
    }
  }
}

// Topic decks (category from slides/decks.tsv).
for (const id of ["9router", "routers"]) {
  for (const suffix of ["", "-my"]) {
    for (const ext of ["html", "pdf"]) {
      const name = `${id}${suffix}.${ext}`;
      SOURCES[name] = `slides/dist/${name}`;
    }
  }
}

// Ops decks (category from slides/decks.tsv).
for (const id of ["git-flow", "cicd", "github-project", "team-ops"]) {
  for (const suffix of ["", "-my"]) {
    for (const ext of ["html", "pdf"]) {
      const name = `${id}${suffix}.${ext}`;
      SOURCES[name] = `slides/dist/${name}`;
    }
  }
}

// Guide PDFs: dest (under guides/) -> source relative to curriculum root.
// Language verified via pdftotext Burmese-script scan (bare GITHUB_SEARCH = MY).
const GUIDE_SOURCES = [
  // drive-upload/gist — git refs (EN)
  "git_beginner.pdf",
  "git_daily.pdf",
  "git_ref.pdf",
  // drive-upload/gist — bilingual pairs
  "apis.pdf",
  "apis-my.pdf",
  "ch3-ideas-toolkit.pdf",
  "ch3-ideas-toolkit-my.pdf",
  "ch3-personal-project-guide.pdf",
  "ch3-personal-project-guide-my.pdf",
  "GITHUB_SEARCH-en.pdf",
  "GITHUB_SEARCH.pdf",
].map((f) => [`guides/${f}`, `drive-upload/gist/${f}`]);

GUIDE_SOURCES.push(
  ["guides/SETUP.pdf", "bootcamp-tour-curriculum/setup/SETUP.pdf"],
  ["guides/PRICING.pdf", "bootcamp-tour-curriculum/setup/PRICING.pdf"],
  ["guides/certs.pdf", "slides/dist/certs.pdf"],
  // newest handout set (supersedes May-31 day_1_cheat-sheets)
  ...[
    "50-linux-commands.pdf",
    "git-guide-my.pdf",
    "markdown-guide.pdf",
    "claude-code-quickref.pdf",
    "journey-map.pdf",
    "recommended-courses.pdf",
    "git-certifications.pdf",
    "social-share.pdf",
    "social-share-my.pdf",
  ].map((f) => [
    `guides/${f}`,
    `bootcamp-tour-curriculum/02-curriculum/detailed/resources/${f}`,
  ]),
);

for (const [dest, src] of GUIDE_SOURCES) SOURCES[dest] = src;

// Deck-local images: some decks reference src="assets/..." relatively
// (e.g. 9router provider logos). Copy the whole dist assets tree so those
// resolve under /decks/assets/.
const assetsRoot = path.join(root, "slides/dist/assets");
const walkAssets = (dir, rel = "") => {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const childRel = rel ? `${rel}/${entry.name}` : entry.name;
    const childAbs = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkAssets(childAbs, childRel));
    else
      out.push([
        `assets/${childRel}`,
        path.join("slides/dist/assets", childRel),
      ]);
  }
  return out;
};
if (fs.existsSync(assetsRoot)) {
  for (const [dest, src] of walkAssets(assetsRoot)) SOURCES[dest] = src;
}

const missing = [];
let copied = 0;
for (const [dest, src] of Object.entries(SOURCES)) {
  const from = path.join(root, src);
  const to = path.join(outDir, dest);
  if (!fs.existsSync(from)) {
    missing.push(`${dest} <- ${src}`);
    continue;
  }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  copied++;
}

if (missing.length) {
  for (const m of missing) console.error(`MISSING SOURCE: ${m}`);
  process.exit(1);
}
console.log(`sync-decks: ${copied} file(s) -> public/decks/`);
