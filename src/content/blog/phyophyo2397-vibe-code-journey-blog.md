---
title: "My VibeCode Journey"
github: PHYOPHYO2397
cohort: 1
date: 2026-12-12
language: en
demo: https://yt-japanese-flashcard.vercel.app
repo: https://github.com/PHYOPHYO2397/YT-Japanese-flashcard
tags: [vibecode, journey]
---

## 1. What I Built

### Personal Project: Flashcard Generator

A tool that turns Japanese YouTube videos into JLPT flashcards. You paste a video link, and it gives you vocabulary cards with readings, meanings, and difficulty levels.

**Two ways to use it:**

- **Batch mode:** Search for videos → download subtitles → process with Python → get flashcards
- **Single video mode:** Paste one YouTube link → get one flashcard deck

### Group Project: QR Dine

A restaurant ordering system built with 9 developers. Customers scan a QR code at their table, browse the menu, and order from their phone. Kitchen staff see orders live. Cashiers handle payments. Owners manage everything.

**Tech used:** Next.js, Supabase, TypeScript, Tailwind CSS

---

## 2. Technical Lessons

### Lesson 1: Always Have a Backup Plan

**What happened:** The flashcard tool needed to get subtitles from YouTube. The first tool (MCP) worked for English but not Japanese. The second tool had the same problem.

**What we did:** We built 5 layers of fallback — if one fails, try the next:

1. youtube-transcript MCP
2. youtube MCP (legacy)
3. yt-dlp command line tool
4. Direct YouTube scraping
5. Supadata API (external service)

**Takeaway:** Never depend on just one external tool. Things break. Build fallback chains.

### Lesson 2: Not Everything Needs Code

**What happened:** The flashcard tool needs to guess JLPT levels (N5–N3).I did this with prompts, not code — the AI reads a word and estimates its difficulty.

**When to use prompts vs. code:**

- **Prompts:** Classification, estimation, anything with fuzzy boundaries
- **Code:** Parsing, counting, filtering, anything that must be exact

**Takeaway:** Use AI for judgment calls. Use code for exact operations.

---

### Lesson 3: Test with Real Users Early

**What happened:** We interviewed 8 people about the flashcard tool. They liked the idea but couldn't find where to paste the YouTube link. The input field wasn't prominent enough.

**What we did:** Redesigned the landing page with a big, obvious input box and placeholder text: _"Paste YouTube URL here..."_

**Takeaway:** User testing before polish catches the biggest usability issue — people can't find the main action.

### Lesson 4: Coordinate When Working in Parallel (QR Dine)

**What happened:** 9 developers worked on different parts at the same time. Shared files (migrations, type definitions) were collision points.

**What we did:**

- Defined state machines explicitly so everyone knew valid transitions
- Used PR checks before editing shared files
- Wrote CLAUDE.md so AI agents followed the same conventions

**Takeaway:** When multiple people work in parallel, define boundaries early and check before touching shared files.

---

## 3. Wins

- **Demo:** https://yt-japanese-flashcard.vercel.app
- **Repo:** https://github.com/PHYOPHYO2397/YT-Japanese-flashcard

- **Team PJ Demo:** https://qrdine-demo.vercel.app/login
- **Team PJ Repo:** https://github.com/vibe-code-tours/team-06-app

I built a web app that takes a Japanese YouTube video link and generates flashcards with readings, meanings, and JLPT levels (N5–N3). You can use it on the web for a single video or run a Python script in batch mode for multiple videos. After 8 users tested it and struggled to find where to paste the link, I simplified the page to one clear, prominent input box.

## 4. Toolbox — MCP, Skills, Plugins & Prompt Techniques

These are the Claude Code tools and techniques I used across both projects.

### Tool 1: MCP Servers (Model Context Protocol)

MCP servers give Claude access to external tools. Each server exposes specific tools that Claude can call during a session.

**Flashcard project:**
| MCP Server | What it does | Used for |
|------------|-------------|----------|
| `youtube-transcript` | Fetches subtitles with language support (`lang: "ja"`) | Primary transcript extraction |
| `magic` (21st.dev) | UI component builder | Built the landing page (hero, pipeline viz, demo card) |

**QR Dine project:**
| MCP Server | What it does | Used for |
|------------|-------------|----------|
| `Supabase MCP` | Database admin access (dev only) | Running migrations, checking RLS policies |
| `GitHub MCP` | PRs, issues, CI status | Tracking parallel workstream PRs |

**Lesson:** MCP servers are your bridge to the outside world. Configure them in `.mcp.json` for team sharing. Always have a fallback — MCP connections break.

---

### Tool 2: Skills (Reusable Workflow Definitions)

Skills are markdown files that define a repeatable workflow. Users trigger them with `/skill-name`. Skills orchestrate — they don't do the heavy lifting themselves.

**Flashcard project:**
| Skill | What it does |
|-------|-------------|
| `flashcard-generator` | Full pipeline: validate URL → extract transcript → call subagent → generate JSON |
| `subtitle-downloader` | Batch download `.ja.srt` files from YouTube search queries |

**QR Dine project:**
Skills were used for common tasks like running migrations, generating types, and validating specs against the codebase.

**Lesson:** Skills are for workflows you repeat. Write them once, use them many times. Keep skills thin — they should call other tools, not contain logic themselves.

---

### Tool 3: Subagents (Focused Background Workers)

Subagents are specialized Claude instances that run in the background with their own context. They're perfect for focused tasks that shouldn't clutter the main conversation.

**Flashcard project:**
| Subagent | What it does |
|----------|-------------|
| `vocabulary-extractor` | Takes transcript segments → finds vocabulary → deduplicates → counts occurrences → outputs structured JSON |

Key features:

- Uses `schema` option for validated structured output
- Language-agnostic (works for any language, not just Japanese)
- Runs in background so main context stays clean

**QR Dine project:**
Subagents were used for code review, documentation writing, and test generation — tasks that produce large outputs better handled in isolation.

**Lesson:** Subagents are for focused, output-heavy tasks. Give them clear instructions and let them work independently. Use schema validation to catch errors at the boundary.

---

### Tool 4: Plugins (Reusable UI Components)

Plugins extend Claude Code's capabilities. The `magic` plugin (21st.dev) was used to build UI components.

**Flashcard project:**
| Plugin | What it does |
|--------|-------------|
| `magic` — `21st_magic_component_builder` | Generates React components from descriptions |
| `magic` — `21st_magic_component_inspiration` | Finds design inspiration |
| `magic` — `21st_magic_component_refiner` | Refines existing components |

Used to build:

- Landing page hero section
- Pipeline visualization diagram
- Interactive demo card
- Filter and sort controls

**QR Dine project:**
Used `shadcn/ui` components (not a Claude plugin, but same idea) for buttons, dialogs, forms — reusable UI pieces.

**Lesson:** Plugins save time on repetitive UI work. Use them for components you'd otherwise write from scratch. But know when to customize — generated components often need manual tweaks.

---

**Technique : Spec-first prompts**

```
Instead of: "Build the flashcard UI"
Use: "Build the flashcard UI according to this spec:
- Front: {word, reading} (Japanese text)
- Back: {meaning, jlpt_level, context_snippet}
- Flip animation on click
- Keyboard navigation (arrow keys)
- JLPT color coding (green=N5, orange=N4, red=N3)"
```

Gave the AI enough detail to build the right thing without back-and-forth.

**Lesson:** Good prompts are specific, structured, and include edge cases. The more precisely you describe what you want, the less you need to fix afterward.

---

## 5. Next Steps

- **What I don't know yet:** How to permanently resolve cloud IP blocking and design strong production security tests from day one.
- **What I want to build next:** Get the flashcard app working smoothly in the cloud, then add audio pronunciation support and a spaced repetition system.
- **One piece of advice for others:** Do not wait for perfection—ship early and put it in front of real users as soon as possible.

---

## Pre-Publish Checklist

- [x] No secrets, tokens, or keys included (including inside screenshots)
- [x] Permission obtained for anyone else's name or photo/image
- [x] All links work
- [x] Demo, repo, and screenshot are included
- [x] At least one person has reviewed and commented
- [x] AI-drafted sections have been revised in my own voice
