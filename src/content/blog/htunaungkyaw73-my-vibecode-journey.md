---
title: "From Messy to Shipping: My VibeCode Tour Journey"
github: HtunAungKyaw73
cohort: 1
date: 2026-12-06
language: en
repo: https://github.com/HtunAungKyaw73
tags: [claude-code, journey, agentic-ai]
---

Six months ago I would have said I "understood" agentic AI. I had read the
blog posts, I had tried a chatbot or two, and I could explain to a friend what
an agent loop is. What I could not do was hand a real project to an AI and
trust the result. That gap — between knowing about agents and actually
building with them — is the whole reason I joined the VibeCode Tour, and it is
the thing the tour closed for me.

## 1. Where I started

My background is a mix of C++, JavaScript, and Python — enough to read code
and patch it, not enough to ship a full product alone. When I joined Cohort 1,
my mental model of AI agents was academic: prompt in, tokens out, some tool
calls in between. I had used Claude Code a few times, but mostly to ask it
questions the way I would ask a search engine.

The tour flipped that framing on day one. Here, AI is not a calculator you
ask — it is a junior teammate you manage. That single sentence sent me back to
my notes more than once, because everything else in the program builds on it.

## 2. The hard parts

### The hard part (1): Letting go, then learning to steer

- **What happened:** My first instinct was to over-manage every agent run. I
  dictated each edit, second-guessed every suggestion, and ended up doing the
  work myself with extra steps.
- **How I worked through it:** I started giving the agent a clear goal, the
  relevant files, and a definition of "done", then reviewing the result
  instead of narrating each move.
- **How I got past it:** Committing before every run. When the agent broke
  something, I could revert in one command instead of panicking — which made it
  safe to let it try bigger things.
- **What still did not work:** Long sessions where the context piled up. The
  agent got vague, and so did I. I learned to start a fresh session when a
  task changed shape. But now the context window is more wide, and the agents evolve continuously.

### The hard part (2): Prompts that describe the destination, not the steps

- **What happened:** Early on, my prompts were either one line long ("fix the
  nav") or a wall of instructions that contradicted itself. Both produced
  work I had to throw away.
- **How I worked through it:** The program's prompt techniques — context up
  front, constraints stated plainly, an explicit output format — turned my
  requests into something the agent could actually execute.
- **How I got past it:** I kept a personal notes file of prompts that worked,
  grouped by task type. Reusing them beat starting from scratch every time.
- **What still did not work:** Anything vague in my own head. If I could not
  say what done looked like, no prompt would fix that for me.

## 3. What I built

The clearest proof of the change is my portfolio site. Before the tour, a
site like that lived in a "someday" list — too much front-end work for the
evenings I had. During the program I built it by working _with_ agents:
planning the structure, letting them scaffold pages, reviewing and rewriting
until it felt like mine.

- **Demo:** https://www.htunaungkyaw.dev/

The bigger one is **Learn Programming Easily**, an open-source CMS for
publishing programming articles. I write posts in an auth-protected admin
panel, and they go live instantly — the article bodies and metadata live in
PostgreSQL, so an edit republishes the static site without a redeploy. Readers
get instant search, tags, RSS, and light/dark themes. It is the first project
where I designed the architecture myself: Next.js, Prisma, Auth.js, tests,
and a deployment pipeline, all steered through conversations with agents.

- **Demo:** https://articles.htunaungkyaw.online/
- **Repo:** https://github.com/HtunAungKyaw73/Learn-Programming-Easily

Why it matters to me: it is not that either site is complicated. It is that
projects of that size used to be out of reach, and now they are a weekend.
The tour also pushed me to finish my certification track — Claude 101, Claude
Code 101, and the AI Fluency courses — so the practical skills have paper
behind them too.

## 4. What's in my toolbox now

### 1) Claude Code

- **What it does:** An agent that reads, edits, and runs the actual project
  instead of just talking about it.
- **How I use it:** One task per session, goals and constraints written out
  first, a commit before every run.
- **Why I like it:** It works where the work lives — the terminal, the repo,
  the test run — so feedback is immediate.
- **Weakness:** It will confidently do the wrong thing if my instructions are
  fuzzy. The quality of the output tracks the quality of my thinking.

### 2) MCP servers

- **What it does:** Connects the agent to outside tools and data — browsers,
  APIs, documentation — instead of keeping it inside the chat window.
- **How I use it:** I add a server when I notice the agent repeatedly guessing
  about something it could just look up.
- **Why I like it:** It turns "I think this is how that API works" into "let
  me check", which kills a whole class of hallucinated answers.
- **Weakness:** Every new server is more configuration and more surface area
  to debug when something misbehaves.

### 3) Skills and subagents

- **What it does:** Packages repeatable know-how into instructions the agent
  loads on demand, and splits big work across focused helper agents.
- **How I use it:** Anything I have done twice becomes a candidate for a
  skill; anything big enough to confuse one agent becomes two.
- **Why I like it:** Consistency. The third run of a task behaves like the
  first.
- **Weakness:** Up-front setup cost — you write the instructions before you
  know every case they will face.

## 5. What's next

- **What I still don't know:** How far agents can go on backend and
  infrastructure work — my comfort zone is front-end, and I want to test that
  boundary honestly rather than assume it holds.
- **What I want to build next:** Many more opensource apps(_learning by doing is my cup of tea_)
- **One tip for the next cohort:** Treat the agent like a capable new
  teammate, not a search box and not a replacement for your judgment. Give it
  context, review its work, and keep the rollback one command away. The tour
  gave me the skill; the community around it — people debugging the same
  week, sharing the same wins — is what kept me going when the work got
  stubborn.
