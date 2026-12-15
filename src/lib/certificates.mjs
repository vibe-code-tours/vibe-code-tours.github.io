// Certificate milestone core: pure data-in → booleans-out, no fs.
// Used by: certificates.test.mjs, src/pages/verify/[github].astro,
// src/components/VerifyBody.astro, scripts/generate-certs.mjs.
//
// Milestone rule (user-approved): levels[login] === 8 ⇒ all four milestones
// true, always — ch-5 team vote + ch-6..8 team build make it structurally
// certain. projects.json / builder frontmatter only enrich, never gate.
import { createHash } from "node:crypto";
import {
  normalizeCerts,
  certMeta,
  certUrl,
  SKILLJAR_VERIFY_BASE,
} from "./certs.mjs";

export const SITE_ORIGIN = "https://vibecode.tours";

// "Anthropic Claude Certifications" must never claim non-Anthropic certs
// (Microsoft Learn, Credly, Alison… ride along in builder frontmatter).
// Bare codes are Skilljar (Anthropic Academy) by construction of normalizeCerts.
const isAnthropicCert = (code) =>
  !String(code).includes("://") ||
  String(code).startsWith(SKILLJAR_VERIFY_BASE) ||
  String(code).startsWith("https://academy.claude.com");

/** True iff the student's highest passed chapter is 8 (case-insensitive). */
export const eligibleForCert = (levels, github) =>
  levels?.[String(github).toLowerCase()] === 8;

export const verifyPath = (github) =>
  `/verify/${String(github).toLowerCase()}/`;

export const verifyUrl = (github) => SITE_ORIGIN + verifyPath(github);

/**
 * @param {{ levels: Record<string, number>,
 *           projects: {github: string, title: string}[],
 *           builder: {name?: string, certs?: Record<string,string>} | null,
 *           github: string }} input
 */
export function certMilestones({ levels, projects, builder, github }) {
  const lower = String(github).toLowerCase();
  const eligible = eligibleForCert(levels, lower);
  const normalized = normalizeCerts(builder?.certs);
  const entries = Object.entries(normalized ?? {});
  const skilljar = entries
    .filter(([, code]) => isAnthropicCert(code))
    .map(([id, code]) => ({
      id,
      label: certMeta(id).label,
      url: certUrl(code),
    }));
  // Non-Anthropic certs (Alison, LinkedIn, Credly, ...) keep their own URL.
  const otherCerts = entries
    .filter(([, code]) => !isAnthropicCert(code))
    .map(([id, code]) => ({
      id,
      label: certMeta(id).label,
      url: String(code).startsWith("http") ? String(code) : certUrl(code),
    }));
  const personalTitle =
    projects?.find((p) => String(p.github).toLowerCase() === lower)?.title ??
    null;
  return {
    eligible,
    chapters: eligible,
    personalProject: eligible,
    teamProject: eligible,
    demoDay: eligible,
    personalTitle,
    skilljar,
    otherCerts,
  };
}

/**
 * Stable content hash for generator idempotency.
 * Caller passes a plain object; key order is fixed by the caller's literal.
 */
export const certHash = (parts) =>
  createHash("sha256").update(JSON.stringify(parts)).digest("hex");

/** Builders whose ch-8 blog post landed after the 2026-12-12 AOE deadline. */
export const isLateCert = (lateList, github) =>
  Array.isArray(lateList) &&
  lateList
    .map((g) => String(g).toLowerCase())
    .includes(String(github).toLowerCase());

/** Template variant for a cert: "late" (marked) or "ontime" (standard). */
export const certVariant = (lateList, github) =>
  isLateCert(lateList, github) ? "late" : "ontime";

/** Template file for a variant (pure; vendored by the bot). */
export const templateFor = (variant) =>
  variant === "late" ? "template-late.html" : "template.html";
