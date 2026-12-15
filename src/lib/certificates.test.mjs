import { test } from "node:test";
import assert from "node:assert/strict";
import {
  eligibleForCert,
  certMilestones,
  verifyPath,
  verifyUrl,
  certHash,
} from "./certificates.mjs";

const L8 = { someuser: 8, halfuser: 7 };

test("eligibleForCert: level 8 only, case-insensitive", () => {
  assert.equal(eligibleForCert(L8, "SomeUser"), true);
  assert.equal(eligibleForCert(L8, "halfuser"), false);
  assert.equal(eligibleForCert(L8, "ghost"), false);
});

test("certMilestones eligible: all four true, enrichments additive", () => {
  const m = certMilestones({
    levels: L8,
    projects: [{ github: "SomeUser", title: "rice-agent" }],
    builder: { name: "Some User", certs: { claude_101: "abc123" } },
    github: "someuser",
  });
  assert.equal(m.eligible, true);
  assert.ok(m.chapters && m.personalProject && m.teamProject && m.demoDay);
  assert.equal(m.personalTitle, "rice-agent");
  assert.equal(m.skilljar.length, 1);
  assert.equal(m.skilljar[0].url, "https://verify.skilljar.com/c/abc123");
  assert.equal(m.skilljar[0].label, "Claude 101");
});

test("certMilestones: not eligible => four false", () => {
  const m = certMilestones({
    levels: L8,
    projects: [],
    builder: null,
    github: "halfuser",
  });
  assert.equal(m.eligible, false);
  assert.ok(!m.chapters && !m.personalProject && !m.teamProject && !m.demoDay);
});

test("certMilestones: passer with no builder => handle fallback, empty skilljar, no throw", () => {
  const m = certMilestones({
    levels: L8,
    projects: [],
    builder: null,
    github: "someuser",
  });
  assert.equal(m.eligible, true);
  assert.equal(m.personalTitle, null);
  assert.deepEqual(m.skilljar, []);
});

test("verifyPath/verifyUrl: lowercase + trailing slash + prod origin", () => {
  assert.equal(verifyPath("SomeUser"), "/verify/someuser/");
  assert.equal(
    verifyUrl("SomeUser"),
    "https://vibecode.tours/verify/someuser/",
  );
});

test("certHash: stable, changes when any part changes", () => {
  const base = {
    template: "T",
    name: "A",
    certs: "c",
    personalTitle: null,
    level: 8,
  };
  assert.equal(certHash(base), certHash({ ...base }));
  assert.notEqual(certHash(base), certHash({ ...base, name: "B" }));
});

test("skilljar urls: full-URL Anthropic certs pass through, never double-prefixed", () => {
  const m = certMilestones({
    levels: L8,
    projects: [],
    builder: {
      name: "X",
      certs: {
        claude_101: "abc123",
        claude_platform_101: "https://academy.claude.com/verify/xyz",
      },
    },
    github: "someuser",
  });
  const byId = Object.fromEntries(m.skilljar.map((c) => [c.id, c.url]));
  assert.equal(byId.claude_101, "https://verify.skilljar.com/c/abc123");
  assert.equal(
    byId.claude_platform_101,
    "https://academy.claude.com/verify/xyz",
  );
});

test("Anthropic section only lists Anthropic-owned certs", () => {
  const m = certMilestones({
    levels: L8,
    projects: [],
    builder: {
      name: "X",
      certs: {
        claude_101: "abc123",
        claude_platform_101: "https://academy.claude.com/verify/xyz",
        github_copilot: "https://learn.microsoft.com/creds/1",
        alison: "https://alison.com/certificate/2",
      },
    },
    github: "someuser",
  });
  const ids = m.skilljar.map((c) => c.id).sort();
  assert.deepEqual(ids, ["claude_101", "claude_platform_101"]);
});

test("certMilestones: non-Anthropic cert goes to otherCerts, not skilljar", () => {
  const m = certMilestones({
    levels: L8,
    projects: [],
    builder: {
      name: "Some User",
      certs: {
        claude_101: "abc123",
        git_fundamentals_alison: "https://alison.com/verify/878eaa3e4a",
      },
    },
    github: "someuser",
  });
  assert.equal(m.skilljar.length, 1);
  assert.equal(m.otherCerts.length, 1);
  assert.equal(m.otherCerts[0].id, "git_fundamentals_alison");
  assert.equal(m.otherCerts[0].url, "https://alison.com/verify/878eaa3e4a");
  assert.equal(m.otherCerts[0].label, "Git Fundamentals Alison");
});

import { isLateCert, certVariant, templateFor } from "./certificates.mjs";

test("isLateCert: listed github => late, case-insensitive", () => {
  assert.equal(isLateCert(["SomeUser"], "someuser"), true);
  assert.equal(isLateCert(["SomeUser"], "other"), false);
  assert.equal(isLateCert(undefined, "someuser"), false);
});

test("certVariant: late vs on-time", () => {
  assert.equal(certVariant(["someuser"], "someuser"), "late");
  assert.equal(certVariant(["someuser"], "halfuser"), "ontime");
});

test("certHash differs between late and on-time variants", () => {
  const base = {
    template: "t",
    name: "N",
    certs: "null",
    personalTitle: null,
    level: 8,
  };
  assert.notEqual(
    certHash({ ...base, variant: "late" }),
    certHash({ ...base, variant: "ontime" }),
  );
});

test("templateFor: maps variant to template file", () => {
  assert.equal(templateFor("late"), "template-late.html");
  assert.equal(templateFor("ontime"), "template.html");
  assert.equal(templateFor(undefined), "template.html");
});
