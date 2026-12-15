// Render printable certificate PDFs for ch-8 passers (local, then commit).
// Required host tools:
//   - chromium      (PDF render, headless print-to-pdf)
//   - pdftoppm      (PNG rasterize, from poppler-utils)
// Flow:eligible (levels.json === 8) -> milestones (certificates.mjs) ->
// template.html tokens + QR -> chromium print-to-pdf -> public/certs/<gh>.pdf.
// Idempotent via committed src/data/cert-hashes.json (content hash per login).
//
// Usage:
//   node scripts/generate-certs.mjs              # render all eligible
//   node scripts/generate-certs.mjs --force      # ignore hash cache
//   node scripts/generate-certs.mjs --render-any <login>   # visual test ONLY:
//     renders to /tmp/cert-<login>.pdf bypassing eligibility, never public/.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import QRCode from "qrcode";
import {
  certMilestones,
  eligibleForCert,
  verifyUrl,
  certHash,
  certVariant,
  templateFor,
} from "../src/lib/certificates.mjs";
import { splitFrontmatter } from "../src/lib/blog.mjs";

const root = path.resolve(import.meta.dirname, "..");
const levels = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/levels.json"), "utf8"),
);
const projects = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/projects.json"), "utf8"),
);
const lateList = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/late-certs.json"), "utf8"),
);
const readTemplate = (variant) =>
  fs.readFileSync(path.join(root, "src/certs", templateFor(variant)), "utf8");
const templates = {
  ontime: readTemplate("ontime"),
  late: readTemplate("late"),
};
const hashFile = path.join(root, "src/data/cert-hashes.json");
const hashes = fs.existsSync(hashFile)
  ? JSON.parse(fs.readFileSync(hashFile, "utf8"))
  : {};
const outDir = path.join(root, "public/certs");
const force = process.argv.includes("--force");
const anyIdx = process.argv.indexOf("--render-any");
const renderAny = anyIdx > -1 ? process.argv[anyIdx + 1] : null;

// builders/<github>.md -> { name, certs } keyed by lowercased github
const buildersDir = path.join(root, "src/content/builders");
const builders = new Map();
for (const f of fs.readdirSync(buildersDir)) {
  if (!f.endsWith(".md") || f.startsWith("_")) continue;
  const { fm } = splitFrontmatter(
    fs.readFileSync(path.join(buildersDir, f), "utf8"),
  );
  if (!fm?.github) continue;
  builders.set(String(fm.github).toLowerCase(), {
    name: fm.name,
    certs: fm.certs,
  });
}

// Fail fast with a clear message if a required host tool is missing.
function requireTool(bin, hint) {
  try {
    execFileSync("which", [bin], { stdio: "pipe" });
  } catch {
    console.error(`${bin} not found: ${hint}`);
    process.exit(1);
  }
}

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

async function renderPdf({ github, forceEligible = false }) {
  const lower = github.toLowerCase();
  const builder = builders.get(lower) ?? null;
  const m = certMilestones({ levels, projects, builder, github: lower });
  const eligible = forceEligible || m.eligible;
  if (!eligible) return { github: lower, skipped: "not-eligible" };

  const name = builder?.name ?? lower;
  const url = verifyUrl(lower);
  const qrSvg = await QRCode.toString(url, { type: "svg", margin: 0 });
  const anthropicBlock =
    m.skilljar.length > 0
      ? `<div class="anthropic"><strong>Anthropic Claude Certifications</strong>${m.skilljar
          .map((c) => esc(c.label))
          .join(" · ")}</div>`
      : "";
  const otherBlock =
    m.otherCerts.length > 0
      ? `<div class="anthropic"><strong>Other certifications</strong>${m.otherCerts
          .map((c) => esc(c.label))
          .join(" · ")}</div>`
      : "";
  const variant = certVariant(lateList, lower);
  const lateBlock =
    variant === "late"
      ? `<div class="late-tag">Late submission · completed after 13-12-2026 / ဒေးဒလိုင်းကျော်ပြီး ပြီးစီး</div>`
      : "";
  const template = templates[variant];
  const html = template
    .replaceAll("{{variantClass}}", variant === "late" ? "late" : "")
    .replaceAll("{{lateBlock}}", lateBlock)
    .replaceAll("{{name}}", esc(name))
    .replaceAll("{{github}}", esc(lower))
    .replaceAll("{{verifyUrl}}", esc(url))
    .replaceAll("{{qrSvg}}", qrSvg)
    .replaceAll("{{anthropicBlock}}", anthropicBlock)
    .replaceAll("{{otherBlock}}", otherBlock);

  const hash = certHash({
    template: createHash("sha256").update(template).digest("hex"),
    name,
    certs: JSON.stringify(builder?.certs ?? null),
    personalTitle: m.personalTitle,
    level: levels[lower] ?? null,
    // Only late certs add the variant key, so on-time hashes stay unchanged.
    ...(variant === "late" ? { variant } : {}),
  });

  const outPdf = renderAny
    ? path.join("/tmp", `cert-${lower}.pdf`)
    : path.join(outDir, `${lower}.pdf`);
  const skip =
    !force &&
    !renderAny &&
    hashes[lower] === hash &&
    fs.existsSync(outPdf) &&
    fs.existsSync(outPdf.replace(/\.pdf$/, ".png"));
  if (skip) return { github: lower, skipped: "unchanged" };

  const tmpHtml = path.join("/tmp", `cert-${lower}.html`);
  fs.writeFileSync(tmpHtml, html);
  fs.mkdirSync(path.dirname(outPdf), { recursive: true });
  execFileSync(
    "chromium",
    [
      "--headless",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      "--virtual-time-budget=10000",
      `--print-to-pdf=${outPdf}`,
      `file://${tmpHtml}`,
    ],
    { stdio: "pipe", timeout: 60000 },
  );
  // PNG rasterized from the finished PDF (same hash gate as the PDF).
  // A chromium screenshot viewport clipped the footer; pdftoppm does not.
  const outPng = outPdf.replace(/\.pdf$/, ".png");
  execFileSync(
    "pdftoppm",
    ["-png", "-r", "96", "-singlefile", outPdf, outPng.replace(/\.png$/, "")],
    { stdio: "pipe", timeout: 60000 },
  );
  fs.rmSync(tmpHtml, { force: true });

  if (!renderAny) {
    hashes[lower] = hash;
    fs.writeFileSync(hashFile, JSON.stringify(hashes, null, 2) + "\n");
  }
  return { github: lower, pdf: outPdf };
}

requireTool("chromium", "install chromium to render certificate PDFs");
requireTool("pdftoppm", "install poppler-utils to rasterize certificate PNGs");

if (renderAny) {
  const r = await renderPdf({ github: renderAny, forceEligible: true });
  console.log(`render-any: ${r.github} -> ${r.pdf ?? r.skipped}`);
  process.exit(0);
}

const eligible = Object.keys(levels).filter((g) => eligibleForCert(levels, g));
const results = [];
for (const g of eligible) results.push(await renderPdf({ github: g }));
const rendered = results.filter((r) => r.pdf).length;
const skipped = results.length - rendered;
console.log(
  `certs: ${eligible.length} eligible, ${rendered} rendered, ${skipped} skipped`,
);
// Cleanup: drop hash entries for logins no longer in levels (defensive).
process.exit(0);
