// Blog helpers: single source of truth for post rules.
// Used by: src/content.config.ts (tag normalize), scripts/validate-blog.mjs (CI gate),
// src/pages/blog/* (tag list + filter).
import yaml from "js-yaml";

export const LANGUAGES = ["my", "en"];

// Tag: lowercase, trimmed, spaces -> "-". "Claude Code" -> "claude-code".
export const normalizeTag = (t) =>
  String(t ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{M}\p{N}-]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

// Unique tags across posts, most used first. Returns [tag, count][].
export const tagCounts = (posts) => {
  const m = new Map();
  for (const p of posts)
    for (const t of new Set(
      (p.data.tags ?? []).map(normalizeTag).filter(Boolean),
    ))
      m.set(t, (m.get(t) ?? 0) + 1);
  return [...m.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );
};

// Split "---\nfrontmatter\n---\nbody". Returns { fm, body, error }.
export const splitFrontmatter = (text) => {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { error: "missing frontmatter (--- block at top)" };
  let fm;
  try {
    fm = yaml.load(m[1]) ?? {};
  } catch (e) {
    return { error: `frontmatter YAML error: ${e.message.split("\n")[0]}` };
  }
  return { fm, body: m[2] };
};

const SECRET_PATTERNS = [
  [/ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}/, "GitHub token"],
  [/sk-ant-[A-Za-z0-9_-]{10,}|sk-[A-Za-z0-9_-]{20,}/, "API key (sk-…)"],
  [/AKIA[0-9A-Z]{16}/, "AWS access key"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key block"],
  [
    /\b(api[_-]?key|token|password|secret|master[_-]?key)\s*[:=]\s*\S{8,}/i,
    "secret assignment",
  ],
];

// Strip fenced code blocks before HTML / placeholder checks (code may show tags).
const stripCode = (s) => s.replace(/```[\s\S]*?```/g, "");

/**
 * Validate one post. Returns { problems: string[], warnings: string[] }.
 * ctx = { filename, builders: Set<github> } (builders = real builder handles).
 */
export const checkPost = (text, ctx) => {
  const problems = [];
  const warnings = [];
  const file = ctx.filename;

  const parsed = splitFrontmatter(text);
  if (parsed.error) return { problems: [parsed.error], warnings };
  const { fm, body } = parsed;

  // Frontmatter
  if (!fm.title || typeof fm.title !== "string" || !fm.title.trim())
    problems.push("title: required");
  if (!fm.github) problems.push("github: required");
  if (!Number.isInteger(Number(fm.cohort)))
    problems.push("cohort: required (number)");
  if (!LANGUAGES.includes(fm.language))
    problems.push(`language: must be one of ${LANGUAGES.join(", ")}`);
  const dateStr =
    fm.date instanceof Date
      ? fm.date.toISOString().slice(0, 10)
      : String(fm.date ?? "");
  if (dateStr.startsWith("YYYY")) problems.push("date: still template value");
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr))
    problems.push("date: required, format YYYY-MM-DD");
  if (fm.tags !== undefined && !Array.isArray(fm.tags))
    problems.push("tags: must be a list");
  const tags = Array.isArray(fm.tags)
    ? fm.tags.map(normalizeTag).filter(Boolean)
    : [];
  if (tags.length < 1) problems.push("tags: add at least 1 tag");
  if (tags.length > 5) problems.push("tags: max 5");
  for (const k of ["demo", "repo"]) {
    if (fm[k] && !/^https:\/\//.test(String(fm[k])))
      problems.push(`${k}: must be an https:// link`);
  }

  // Filename + identity: <github>-<slug>.md, github must match a real builder card
  const base = file.replace(/\.md$/, "");
  if (
    fm.github &&
    !base.startsWith(`${String(fm.github).toLowerCase()}-`) &&
    !base.startsWith(`${fm.github}-`)
  )
    problems.push(`filename must start with "${fm.github}-" (got ${file})`);
  if (fm.github && ctx.builders && !ctx.builders.has(String(fm.github)))
    problems.push(
      `github "${fm.github}" does not exactly match your builder card — copy github: from your builder card file`,
    );

  // Markdown body
  const code = stripCode(body);
  if (/<!--/.test(code))
    problems.push("HTML comment <!-- --> left in — delete template comments");
  const noAuto = code.replace(/<(https?:\/\/[^>\s]+|mailto:[^>\s]+)>/g, "$1");
  const html = noAuto.match(/<\/?[a-zA-Z][^>\n]*>/g);
  if (html) problems.push(`raw HTML/placeholder not allowed: ${html[0]}`);
  if (/\]\(\s*(javascript|data):/i.test(code))
    problems.push("unsafe link scheme");
  for (const [re, label] of SECRET_PATTERNS)
    if (re.test(body))
      problems.push(`possible ${label} in post — remove it and rotate if real`);
  const unfilled = code
    .split("\n")
    .filter((l) => /^\s*[-*]\s*\*\*[^*\n]+:\*\*\s*$/.test(l));
  if (unfilled.length)
    problems.push(
      `${unfilled.length} unfilled field(s), e.g. "${unfilled[0].trim()}"`,
    );
  if (!/^##\s/m.test(body)) problems.push("needs at least one ## section");
  if (/https?:\/\/(localhost|127\.0\.0\.1)/.test(body))
    warnings.push("localhost link in post");

  // Length: Burmese has no spaces, so count non-space characters (rough).
  const chars = code.replace(/\s+/g, "").length;
  if (chars < 1000)
    warnings.push(
      `short post (${chars} non-space chars); guide asks ~5–8 min read`,
    );

  return { problems, warnings };
};

// Local media refs in the body: Markdown targets that start with /blog/
// (images, clips). External https:// media is not checked.
export const localMediaRefs = (body) => [
  ...new Set(
    [...String(body).matchAll(/\]\((\/blog\/[^)\s]+)\)/g)].map((m) => m[1]),
  ),
];

// Newest post by one author (date desc). undefined when none.
export const latestPostBy = (posts, github) =>
  posts
    .filter((p) => p.data.github === github)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())[0];
