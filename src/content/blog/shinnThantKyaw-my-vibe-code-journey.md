---
title: "Shin Thant's VibeCode Tour Journey"
github: shinnThantKyaw
cohort: 1
date: 2026-12-08
language: en
demo: https://the-wishire.vercel.app/
repo: https://github.com/shinnThantKyaw/TheWishire
tags: [claude-code, journey, agentic-ai]
---

Before joining the VibeCode Tour, I knew almost nothing about vibecoding or
agentic coding. I had never used a coding agent before — I had only heard names
like Claude in passing. I already had experience building web apps and working
on software projects with teams, so writing code by hand was familiar, while
building _with_ autonomous coding agents was completely new territory. I joined
Cohort 1 because I realized how little I knew about this shift and wanted to
learn how to actually use it in real projects.

## 1. Where I started

My background is in frontend development, mainly working with React and Next.js.
Across previous web apps and team projects, my workflow was traditional: read the
tickets, write components and state logic manually, debug in the browser, and
open pull requests.

When I heard about the VibeCode Tour, I knew I had a gap. Everyone was talking
about AI coding, yet I did not know how coding agents worked in a real repo, how
to prompt them effectively, or how to fit them into a team workflow. Joining the
tour was my way to stop watching from the sidelines and learn agentic coding
hands-on.

## 2. The hard parts

### The hard part (1): Managing token usage and context

- **What happened:** Early on, I did not know how to manage context or token
  usage well. I often passed unnecessary files and extra data into sessions,
  burning through tokens and filling up the context window before getting much
  done.
- **How I worked through it:** With guidance from the instructor, I started
  being much more intentional about what context to load—separating planning
  from implementation and scoping each session to a smaller, concrete task.
- **How I got past it:** My context discipline has noticeably improved compared
  to when I started. It is still not perfect, and I am still refining it, but I
  no longer dump entire folders into a prompt blindly.
- **What still did not work:** Letting a session drift across multiple unrelated
  tasks still degrades output quality fast. Keeping prompts focused takes
  constant effort.

### The hard part (2): Setting up browser MCPs (Chrome DevTools MCP)

- **What happened:** While trying to connect browser debugging tools to my agent
  workflow, I ran into trouble setting up `chrome-devtools-mcp`
  (`mcp__chrome-devtools__list_pages`).
- **How I worked through it:** I checked my `.claude/settings.local.json`
  configuration and fell back to local `curl` checks against the dev server,
  manual browser testing, and automated TypeScript, lint, and Vitest checks so
  development could keep moving.
- **How I got past it:** Honestly, I still have not solved this problem. I am
  still troubleshooting the setup and cannot use Chrome DevTools MCP yet.
- **What still did not work:** Automated live browser inspection through Chrome
  DevTools MCP remains unresolved in my environment, even though other MCP
  servers worked smoothly.

## 3. What I built

During the tour I worked on two very different projects: a solo full-stack web
app and a fast-paced multiplayer team project.

My personal project is **Wishire**, a digital gift website platform where users
can create personalized digital gift websites and greeting experiences to share
with loved ones. It supports bilingual Myanmar/English copy, multi-photo gift
reveals, and real-time sync between creator and recipient. Under the hood, it
uses Next.js 16, React 19, Motion v13, Prisma 6, and Supabase (`@supabase/ssr`
with Postgres and RLS policies), tested with Vitest and Testing Library and
deployed on Vercel. Using Claude Code with a structured planning workflow
helped me map out architecture, pitfalls, and requirements up front before writing
and verifying each feature.

- **Demo:** https://the-wishire.vercel.app/
- **Repo:** https://github.com/shinnThantKyaw/TheWishire

With Team 08, we built **The Chosen One**, a multiplayer Truth or Dare party
roulette web app and PWA built with React, Tailwind CSS, Motion,
`canvas-confetti`, `lucide-react`, Web Audio API / HTML5 Audio, and
`vite-plugin-pwa`. My contributions spanned the full lifecycle of the app:

- **Planning & kickoff (#9):** Initialized `.planning/` docs (`PROJECT.md`,
  `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, research and codebase maps),
  authored the Phase 1 parallel-work proposal, added the 24-screen design
  reference (`Screens.png`), and set up core dependencies.
- **Phase 1 core gameplay (#23):** Built multi-touch finger tracking and
  auto-countdown (`useMultiTouch`, `FingerSelectionScreen`, `PlayerDot`), the
  spinning `RouletteScreen` with winner reveal and crown animation, six reusable
  UI components (`NeonButton`, `GlassPanel`, `CardBack`, `DifficultyBadge`,
  `PackBadge`, `TimerDisplay`), the initial 192-card dataset with Fisher-Yates
  and difficulty filtering, `AnimatePresence` transitions, and the splash logo.
- **Myanmar localization (#25, #67):** Translated UI copy across screens and
  badges into Burmese, refined instructions and status labels, and added a
  mobile-friendly `?` timer tooltip in `SetupScreen`.
- **Phase 2 integration (#28):** Implemented `SetupScreen`, `NextRoundScreen`,
  the 5-slide swipeable `OnboardingScreen`, the floating `SettingsButton`
  drawer, phase persistence in `GameContext`, and integrated teammates'
  card-flip, timer, voting, and result screens into the complete game loop.
- **Audio, desktop support & reliability (#86):** Replaced Howler with a Web
  Audio API SFX manager (`useSound`) and an HTML5 Audio BGM crossfader
  (`PhaseMusic`), added desktop click-to-add / right-click-to-remove player
  controls and couple-pack limits, implemented consecutive no-repeat player
  selection (`selectPlayer` + tests), merged Truth/Dare selection into
  `PlayerSelectedScreen`, added an `ErrorBoundary` (+ tests), and fixed dark
  background styling to eliminate white flashes between transitions.
- **UI polish, PWA & docs (#69, #70, #91, #93, #95, #104, #106, #107):** Polished
  `CardRevealScreen`, `VotingPanel`, and `NeonButton`; built `usePwaInstall` (+
  tests) and the iOS install prompt; designed the animated neon-glow tagline,
  updated `TheChosenOneLogo.png`, fixed Open Graph metadata, and kept
  `README.md`, `docs/ARCHITECTURE.md`, and `CLAUDE.md` synced.

- **Demo:** https://vibecode.tours/team-08-app
- **Repo:** https://github.com/vibe-code-tours/team-08-app

## 4. What's in my toolbox now

### 1) Claude Code

- **What it does:** An agentic coding partner in the terminal that plans, edits
  code across the repo, and runs verification commands directly.
- **How I use it:** I pair Claude Code with a structured GSD planning workflow
  to generate `PROJECT.md`, `REQUIREMENTS.md`, and deep-dive research docs
  (`ARCHITECTURE.md`, `FEATURES.md`, `PITFALLS.md`, `STACK.md`) before coding.
  After edits, it runs `npx tsc --noEmit`, ESLint (which caught React 19
  compiler hook rules), Vitest/Testing Library specs, and Vercel CLI
  deployments.
- **Why I like it:** Planning first and verifying after every change keeps fast
  iteration grounded in real passing builds and tests.
- **Weakness:** If I feed it noisy context or skip scoping a session, it burns
  tokens quickly and needs tighter direction.

### 2) MCP servers

- **What it does:** Connects coding agents to external documentation, memory,
  and tools outside the local repository.
- **How I use it:** **Context7 MCP** (`resolve-library-id`, `query-docs`)
  looks up current documentation for Next.js 16, Motion v13, Prisma 6, and
  `@supabase/ssr` instead of relying on stale training data, and
  **claude-mem MCP** (`work_state_write`) persists working state across
  sessions.
- **Why I like it:** Up-to-date framework docs inside the loop prevent subtle
  version mismatches, especially across fast-moving libraries.
- **Weakness:** Setup and environment debugging can be tricky—as with my
  unfinished Chrome DevTools MCP setup, a broken MCP forces you back to manual
  checks and `curl`.

### 3) Skills and subagents

- **What it does:** Skills encode reusable domain best practices into local
  instructions, while subagents split research and implementation work across
  focused passes.
- **How I use it:** In Wishire, I loaded repo-local skills (`supabase`,
  `supabase-postgres-best-practices`, and `prisma-composer` under
  `.agents/skills/` and `.claude/skills/`) so schemas, SSR cookie auth, RLS
  policies, and Postgres queries stayed solid. I also used multi-agent and
  subagent passes during planning and UI/UX iterations such as real-time
  creator-to-recipient sync, bilingual Myanmar/English updates, and multi-photo
  gift reveal fixes.
- **Why I like it:** It brings consistent architectural habits into every pass
  without repeating the same instructions manually.
- **Weakness:** You still have to maintain clear project rules and review the
  output, especially when multiple passes touch shared files.

## 5. What's next

- **What I still don't know:** I still have not clearly defined my next big
  roadmap milestone—and on the tooling side, I still want to get Chrome
  DevTools MCP working cleanly.
- **What I want to build next:** Continue building real projects while
  practicing how to use vibecoding and context management effectively.
- **One tip for the next cohort:** Treat `CLAUDE.md`, small PRs, and real review
  like your safety rails—don't let AI speed replace your React instincts.
  Vibecoding lets you ship screens and animations absurdly fast, which is
  amazing until four teammates prompt in parallel and a branch quietly
  overwrites a fix, leaks a `setInterval`/timer, or leaves stale docs behind.
  Put your hard-won rules in `CLAUDE.md` (for us: key multi-touch by
  `touch.identifier`, never index; set `vite-plugin-pwa` `registerType` to
  `'prompt'`, not `'autoUpdate'`), keep every session scoped to one issue and
  one small PR, and always read the diff plus run lint, test, and build before
  you merge.
