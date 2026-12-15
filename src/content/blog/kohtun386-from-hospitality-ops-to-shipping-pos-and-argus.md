---
title: "From Hospitality Operations to Shipping a Multi-Tenant POS and Security Agent"
github: kohtun386
cohort: 1
date: 2026-12-08
language: en
demo: https://pos-system-gilt-mu.vercel.app/
repo: https://github.com/kohtun386/POS-system
tags: [claude-code, supabase, mcp, debugging, vibecodetours]
---

## 1. The Beginning

Before joining VibeCodeTours Cohort 1, my background was over ten years in hospitality management and business operations in Myanmar, alongside an earlier stint co-founding an IT services company. I knew how businesses actually run behind the counter—where staff get slowed down, how billing errors happen, and why generic tools break under local constraints—but I had never shipped a full-stack SaaS application myself.

I joined VibeCodeTours to bridge that gap: to turn operational domain knowledge into working, testable software using AI-assisted coding, proper Git workflows, and real database engineering.

## 2. The Struggles

### Challenge 1: Breaking Out of Infinite Supabase RLS Recursion (`POS-system`)

- **What happened:** While building multi-tenant isolation in Supabase, all four `shop_memberships` Row-Level Security (RLS) policies used inline self-referencing `EXISTS (SELECT ... FROM shop_memberships)` queries. PostgreSQL threw error `42P17` (infinite recursion), which cascaded into `500` errors across every table that depended on `current_shop_ids()`.
- **How I debugged it:** I traced the failing queries directly against the Supabase database using the `supabase-platform` MCP (`list_tables`, `execute_sql`, and `get_advisors`) to pinpoint which policy was triggering the recursive loop.
- **How I got past it:** I replaced the inline subqueries with three `SECURITY DEFINER` helper functions (`is_shop_admin`, `is_shop_admin_or_manager`, and `count_shop_memberships`) that bypass RLS safely, then recreated all four policies to call only those helpers (commit `78a7ca6`, migration `20260724052827`).
- **What didn't work:** Trying to patch individual table policies or adjust frontend queries did nothing—every read still hit `current_shop_ids()` and looped until the policy design itself was moved into `SECURITY DEFINER` helpers.

### Challenge 2: Enforcing Agent Schema and Uptime Contracts (`ARGUS`)

- **What happened:** On our Cohort 1 team project **ARGUS** (`vibecode-team7/ARGUS`), I worked on the Windows Agent and frontend. Early on, the Windows Agent's uptime calculation returned an epoch-style timestamp instead of seconds since boot, its payload included fallback `not_detected` entries (for Ollama, Cursor, Copilot, and MCP) that broke the backend schema, and timestamps included microseconds that mismatched the team's `strftime` format.
- **How I debugged it:** Instead of waiting on full-stack runs every time, I added a `--json` flag to the agent so I could inspect the raw JSON output locally on Windows 11 before sending anything to the FastAPI backend (`PR #10`).
- **How I got past it:** I rewrote the uptime calculation to measure duration in seconds (verified at 29,778 seconds with 5 valid findings on Windows 11), stripped out the fallback `not_detected` blocks so only detected tools are reported, aligned the timestamp format by removing microseconds, and resolved a branch merge conflict that left behind a stray `scan_output.json`.
- **What didn't work:** Relying on backend error logs alone slowed down iteration, and leaving default fallback entries in the scanner caused schema validation rejections until they were removed completely.

## 3. The Win

- **Demo:** [https://pos-system-gilt-mu.vercel.app/](https://pos-system-gilt-mu.vercel.app/)
- **Repo:** [https://github.com/kohtun386/POS-system](https://github.com/kohtun386/POS-system)

![CoffeeShop POS terminal with product grid, cart, and checkout](/blog/kohtun386/pos-desktop.png)

![Inventory management with stock levels and product actions](/blog/kohtun386/inventory-desktop.png)

![Reports dashboard with revenue charts and sales summaries](/blog/kohtun386/reports-desktop.png)

My personal project for the cohort started by forking `Keshara1997/POS-system` and grew into **CoffeeShop POS**—440 commits of my own work on top of the 12 upstream commits (and later spun off into a separate private commercial build). Using React, TypeScript, Vite, Tailwind CSS, and Supabase (92 migrations and 13 Edge Functions), I adapted the app for Myanmar coffee shops: MMK-only currency, nine local payment methods (including KBZpay, WavePay, AYAPay, CBPay, and MPU), multi-tenant shop memberships, 18 capability-gating keys, atomic `checkout_complete()` and `reserve_invoice_number()` database RPCs, and 7 Playwright E2E journey specs.

Alongside my solo build, collaborating with Team 7 on [ARGUS](https://github.com/vibecode-team7/ARGUS) ([demo](https://argus-scanner.duckdns.org)) taught me how to ship in a shared codebase—handling Windows Agent schema compliance (`PR #10`) and adding two-step logout confirmation plus CSV export (`PR #49`) on the React dashboard.

## 4. What I Learned (Toolbox)

### 1) Custom Subagents and Hooks (`.claude/` + `vibecode@litellm`)

- **What it does:** Structures AI coding around specialized roles (`db-guardian`, `pr-reviewer`, `architecture-architect`, `git-pilot`) and enforces rules before risky commands run.
- **How I used it:** I set up a `hooks/pre-tool-use.json` guard that intercepts `supabase db` or `psql` commands and reminds `db-guardian` to review migrations, and routed PRs through `pr-reviewer` before merging.
- **Why I like it:** It caught real security and data-integrity bugs early—like fixing an invitation-token privilege escalation (`e9a3984`) and dropping leftover triggers that double-counted customer stats (`62b8fde`).
- **Weakness:** Subagents and hooks take discipline to maintain; if rules aren't kept updated as the repo evolves, the harness can feel heavy or drift from the actual codebase.

### 2) Supabase Platform MCP & Context7

- **What it does:** Connects Claude Code directly to Supabase (`list_tables`, `execute_sql`, `apply_migration`, `get_advisors`) and pulls up-to-date library documentation via `context7`.
- **How I used it:** I used `supabase-platform` MCP to inspect live RLS policies, apply migrations, and check database advisors while debugging `POS-system`, and `context7` to verify framework APIs without guessing.
- **Why I like it:** Having the agent inspect the real schema eliminated guesswork during migrations and RLS debugging.
- **Weakness:** Direct database access via MCP requires strict guardrails (`scripts/safe-supabase.sh` and human review) so an agent never runs destructive SQL unprompted.

### 3) Automated Quality Gates (Playwright, Husky & CI Security Scanners)

- **What it does:** Runs automated checks before code is committed or merged—typechecking, schema-drift checks, i18n parity, E2E journeys, and security scanning.
- **How I used it:** In `POS-system`, Husky runs `check:schema` and `check-i18n-parity.ts` on pre-commit alongside 7 Playwright journey specs and Vitest tests (which helped me clear 199 TypeScript errors down to zero in `ed565b5`). In `ARGUS`, GitHub Actions ran lint/test/Docker builds plus Semgrep, Trivy, and Gitleaks.
- **Why I like it:** Automated gates catch silent regressions—like async `loadData()` overwriting Playwright's test-injected capabilities (`866285c`)—before they reach `main`.
- **Weakness:** Setting up `.env.test` loaders, local emulators, and CI pipelines takes extra upfront effort, especially when tests run serially.

## 5. What's Next

- **What I still don't know:** I want to go deeper into production observability, automated database rollback strategies, and scaling multi-tenant SaaS security audits without relying on manual checklists.
- **What I want to build next:** I am currently applying everything I learned in Cohort 1 to build **Factory ERP V4** (`factory-erp-supabase`), a mobile-first ERP SaaS for textile and weaving SME mills in Myanmar. Built on strict TypeScript (`strict: true`), 115+ Supabase migrations with RLS and `SECURITY DEFINER` RPCs, and bilingual (`en`/`my`) support, it locks four layers together—Database/RPCs, generated TypeScript types, UI contexts, and automated static gates (`db:types:check`, `verify:governed-writes`, `verify:rpc-allowlist`, `verify:design-system`, plus i18n parity)—so a change in one layer never causes silent regressions in another. To keep AI edits disciplined across all four layers, I evolved my Cohort 1 harness (`AGENTS.md`, `.agents/rules/`, and MCP) into a four-step workflow: **Scan** the codebase first without editing, **Specify** the exact cross-layer plan and confirm business rules with me, **Implement** DB, UI, tests, and docs together until every gate passes, and **Verify** with a separate reviewer model across the browser and database before I approve the final commit.
- **One piece of advice for the next cohort:** Lock your scope early, keep your `main` branch protected behind PRs and automated checks, and treat AI as a pair programmer whose database migrations and security boundaries you still verify yourself.
