---
title: "My VibeCode Tours Journey: Learning to Build with AI"
github: GadayHtun
cohort: 1
date: 2026-12-16
language: en # my / en
repo: https://github.com/GadayHtun
tags: [vibecode, journey, cohort-1]
---

## 1. The Beginning

I joined VibeCode Tours cohort 1 with a problem I had watched happen in real warehouses: inventory lives in spreadsheets, counts happen quarterly, and by the time a discrepancy shows up in a report, the money is already gone. I wrote a one-page proposal for an inventory control platform — approvals, an append-only transaction ledger, reconciliation — and started the repo on day one with a bare Laravel scaffold.

What I did not have yet was a repeatable way to turn an idea into shipped software. That is what I came to learn: not just "can AI write code," but can I drive a full loop — plan, build, deploy, break it in production, debug it, verify the fix — with AI as the accelerator and me as the person who owns every decision?

## 2. Challenges

### Challenge 1: Login broke in production — 419 Page Expired and mixed content

- **What happened:** The app worked locally on `localhost:8080` but fell apart the moment I deployed it to Render. Login returned `419 Page Expired`, the login form action and navigation links silently used `http://` instead of `https://`, and the session cookie was never set — because Render terminates SSL in front of my containers, and PHP had no idea it was serving HTTPS.
- **How I debugged it:** I stopped guessing at config files and started looking at the wire. Using the Playwright and Chrome DevTools MCP servers, I drove a real browser through the login flow and inspected network requests, `Set-Cookie` headers, and the form action. The cookie had no `Secure` flag, `X-Forwarded-Proto` was not reaching PHP-FPM, and my URLs were generated from a request that looked like plain HTTP. Context7 gave me current Laravel and nginx/FastCGI documentation instead of whatever I half-remembered.
- **How I overcame it:** It took a sequence of pull requests, not one fix. I set the HTTPS FastCGI parameter so Laravel saw the real protocol, fixed secure URL generation, and — the counterintuitive one — removed `SESSION_DOMAIN` entirely, because Render's shared parent-domain cookies were being rejected. Then I re-ran the automated login test until the cookie came back `Secure; HttpOnly` and the flow passed end to end. Issues #19 and #22–25 closed.
- **What did not work:** Editing `.env` values blindly and redeploying, hoping the next attempt would stick. Hardcoding `https://` into every link — a band-aid that broke as soon as the domain changed. The `SESSION_DOMAIN` fix taught me that a config option can be *correct in isolation* and still wrong behind someone else's proxy.

### Challenge 2: The Docker and Render deployment wall

- **What happened:** Even after the app ran locally, production threw a wall of failures: HTTP 500s on first boot, `storage/` permission denials, nginx unable to find its config, `envsubst` missing during Render's startup script, and a supervisor warning about running as root. Every fix exposed the next problem.
- **How I debugged it:** `docker compose logs`, entrypoint tracing, and small isolated changes — one fix per pull request so I could tell which change actually mattered. I treated the container as a black box to interrogate, not a script to paste.
- **How I overcame it:** I fixed the Dockerfile (adding `sqlite3-dev`, dropping conflicting built-in PDO), wrote an entrypoint that fixes `storage/` permissions before boot, moved nginx config to `conf.d`, read `PORT` dynamically from Render's environment instead of hardcoding 8080, installed `gettext-base` so `envsubst` existed at deploy time, and added database seeding plus health checks so MySQL and Redis were ready before the app connected. Issues #5–#11 and #17 closed along the way.
- **What did not work:** Assuming a Dockerfile tuned for local development would behave the same on a PaaS with its own proxy, ports, and startup expectations. Copying compose files from tutorials without understanding what each line protected against.

## 3. Success

**Warehouse** is an inventory control platform for multi-location operations, built from that day-one proposal into a running, public system.

**Why I built it:** manual cycle counts are slow, spreadsheets are error-prone, and most inventory systems just *record* — they do not watch. Warehouse records every movement in an append-only ledger with pessimistic locking and idempotency keys, then actively monitors for drift.

**How it works:**
- **3 role tiers** — Admin, Supervisor (the control center), and Agent (stock operations), enforced on every route.
- **Append-only transaction ledger** — no stock changes without an auditable event; no direct database edits.
- **6-stage gated reconciliation** — `draft → in_progress → submitted → under_review → closed`, with large variances (over 5% or 50 units) requiring a *different* supervisor's approval.
- **8 autonomous agent checks** — negative stock, dormant stock, rapid depletion, variance drift, duplicate movements, and more — deduplicated by content hash.
- **Dashboard** with four cached metrics (pending reconciliation, agent findings, 30-day variance, low stock) and a live stock movement feed.

**Demo:** https://warehouse-mesm.onrender.com/
**Repo:** https://github.com/GadayHtun/warehouse (MIT)

![Warehouse dashboard — four metric widgets and recent stock movements](/blog/GadayHtun/dashboard.png)

![Login page — brand panel with demo credentials](/blog/GadayHtun/login.png)

It ships as five Docker services with one `docker compose up -d --build`, runs PHPUnit tests, and closed all four issues from the automated feedback audit — including the empty "Stock by Location" column and missing current-stock display in transaction forms, both found and verified through browser automation.

## 4. What I Learned (Toolbox)

### 1) Playwright MCP

- **What it does:** Drives a real browser — navigate, click, fill forms, take full-page screenshots.
- **How I used it:** Ran an automated audit of the live app that produced the original feedback list (HTTP form action, empty stock column, role-title mismatch), then reproduced and verified every fix — login flow, stock levels API, and the final desktop/mobile screenshots.
- **Why I like it:** It closes the loop. Unit tests tell me the code is right; Playwright tells me the *page* is right — which is where all four production bugs lived.
- **Weakness:** Needs a running app and careful credential hygiene (demo accounts only), and it is slower than a test suite, so it complements tests rather than replacing them.

### 2) Chrome DevTools MCP

- **What it does:** Inspects network requests, console messages, and cookies at the protocol level.
- **How I used it:** Traced the 419 error to a missing `Secure` cookie flag behind Render's SSL termination, verified `Set-Cookie` headers after each config change, and checked responsive breakpoints.
- **Why I like it:** Root-cause visibility — when something fails *between* my app and the browser, this shows the actual bytes on the wire instead of my assumptions.
- **Weakness:** Per-issue and manual — great for a deep dive, poor as a regression suite. Playwright (or tests) still handles repeatable coverage.

### 3) Context7

- **What it does:** Fetches current, version-specific library documentation on demand.
- **How I used it:** Looked up Laravel 12, PHP 8.4, Tailwind, and nginx/FastCGI behavior while writing code, instead of trusting training data that might be stale.
- **Why I like it:** API details and config defaults change fast — getting the *current* answer once saved me from re-debugging already-solved problems.
- **Weakness:** It does not know my codebase; docs never replace reading the actual error log.

### 4) Custom subagents + the variance-analysis skill

- **What it does:** Two purpose-built subagents — `database-engineer` (schema, migrations, indexes) and `inventory-reconciler` (ReconcilerEngine design) — plus a locked `variance-analysis` skill defining the decomposition and materiality methodology.
- **How I used it:** Delegated schema and engine design with crisp briefs, then baked the skill's methodology into `ReconcilerEngine::calculateVariance()` and the materiality thresholds (5% / 50 units).
- **Why I like it:** Specialized context stays out of my main thread, and a skill encodes a *method* — so variance handling stayed consistent from engine to dashboard to agent checks.
- **Weakness:** Delegation only works with a sharp brief; vague prompts produce confident-but-wrong designs, so subagent output always needed my review.

## 5. What's Next

- **What I don't know yet:** real accessibility (ARIA attributes, `focus-visible`, screen-reader flows), how this architecture behaves past demo-scale data, ML-based demand forecasting, and enterprise SSO.
- **What I want to build next:** Slack/Teams webhooks when a critical agent finding fires, variance trending charts across locations, a mobile barcode-count mode for the warehouse floor, swapping the database queue driver for Redis at production throughput, and lightweight GoatCounter analytics.
- **One tip for the next person:** verify every fix in a real browser, not just in tests. Three of my four production bugs were invisible to `phpunit` and obvious the moment I drove the actual login flow — automation that sees what the user sees is the fastest path from "it works on my machine" to "it works in production."

---

## Publish Checklist

- [ ] Secret / token / key မပါဘူး (screenshot ထဲမှာပါ စစ်ပြီး)
- [ ] တခြားသူရဲ့ နာမည်/ပုံ အတွက် ခွင့်ပြုချက် ရှိတယ်
- [x] Link တွေ အားလုံး အလုပ်လုပ်တယ် (demo + repo verified)
- [x] Demo / repo / screenshot ထည့်ထားတယ်
- [ ] အနည်းဆုံး တစ်ယောက်က ဖတ်ပြီး comment ပေးပြီးပြီ
- [ ] AI ရေးတဲ့ အပိုင်းတွေကို ကိုယ့်စကားနဲ့ ပြန်ပြင်ပြီးပြီ
