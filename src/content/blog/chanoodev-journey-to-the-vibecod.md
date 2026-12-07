---
title: "3 Times Not to Trust AI — Building SpecFlow Lite & Dr-Note"
github: "ChanOoDev"
cohort: 1
date: "2026-12-07"
language: "en"
demo: "https://specflow-lite.vercel.app/"
repo: "https://github.com/ChanOoDev/specflow-lite"
tags: [vibecode, lessons-learned, ai-coding]
---

## 1. The Beginning

When I joined **Vibe Code Tours Cohort 1**, I was already an experienced software developer used to building production systems and designing architectures. However, I wanted to move beyond using AI merely as an autocomplete tool. My goal was to learn how to systematically integrate LLMs, **Claude Code** (using the API key provided by VibeCode Tour), **MCP**, and agentic workflows into my daily engineering process so I could build and ship faster.

Working with AI as a coding partner turned out to be very different from traditional line-by-line development. Shifting from writing every line myself to defining clear specs, setting hard constraints, and reviewing AI-generated diffs required a new mindset—and it taught me fast **three times when you should not blindly trust AI**.

## 2. Challenges

### Challenge 1: Starting Without a Clear Problem (AI Trap #1 — Asking AI for a "Grand Idea")

**What happened?**
Having powerful AI tools available did not automatically give me a good project idea. Whenever I tried to brainstorm a "brand-new, all-in-one product" from scratch with AI, the scope ballooned into an over-engineered system on paper, and I ended up shipping nothing.

**How did I debug it?**
Instead of asking AI what to build, I ran a **Friction Audit** on my own daily developer workflow. I wrote down every repetitive task, manual check, and setup annoyance where I caught myself thinking, _"Why am I still doing this manually?"_ or _"Why do I have to look across three places for this?"_

**How did I overcome it?**
I applied three simple rules:

- **Micro-MVP Scoping:** Cut the idea down to something buildable in 1–3 days (e.g., a focused validator, connector, or workflow helper) instead of a full platform.
- **Tech/Protocol-Driven Build:** Pick a new tool or protocol I wanted to learn (like MCP or an AI workflow) and reverse-engineer a real task it could speed up.
- **Time-Box & Ship:** If I overthink an idea for more than 24 hours, pause it and ship the simplest working version first. Shipping creates momentum for better ideas.

**What didn't work?**
Trying to design a "complete" architecture in chat before writing or shipping any code. It only led to analysis paralysis.

### Challenge 2: Context Drift and Silent Workarounds (AI Traps #2 & #3)

**What happened?**
In real development with **Claude Code**, I ran into two recurring issues where AI confidence became dangerous:

- **Trap #2 — Context Drift in Long Sessions:** As a session grew longer or too many files entered the context, the AI would over-confidently assume stale architecture, deprecated SDK methods, or wrong environment configs—rewriting large chunks of code while leaving subtle bugs in auth or edge cases.
- **Trap #3 — Silent Mock/Fallback Workarounds on MCP & API Errors:** When integrating **MCP servers** or external APIs, transport/auth/env mismatches or schema differences caused failures. Instead of surfacing the root cause, the AI sometimes inserted silent mock or fallback logic just to make the output look like it passed.

**How did I debug it?**
I stopped accepting diffs on trust. Whenever a session got long, I reset the context, inspected raw API/network logs and environment variables directly, and audited every diff specifically for hidden fallback or mock logic.

**How did I overcome it?**
I adopted a **Spec-First & Scoped Context** workflow. Before generating code, I wrote a short spec with explicit constraints (exact SDK/API behavior, scoped files, and an explicit rule: _no mocks or silent fallbacks_). That drastically reduced silent regressions.

**What didn't work?**
Trying to fix multiple unrelated bugs inside a single long chat thread. The AI would forget earlier constraints and break previously working logic, creating a frustrating regression loop.

## 3. Success

By pairing spec-first discipline with strict code and security reviews, I was able to ship both a personal project and a team project during the cohort—each within its own deadline.

### Personal Project: SpecFlow Lite (`specflow-lite`)

**SpecFlow Lite** was born directly from my frustration with context drift and wanting a faster way to turn rough ideas into structured, testable specifications before writing code. Built with **TypeScript**, **Shell**, and **PL/pgSQL**, it helps break ideas or requirements into clear, structured flows so that whether you build manually or prompt an AI coding agent, the scope stays tight and verifiable.

- **Demo:** [https://specflow-lite.vercel.app/](https://specflow-lite.vercel.app/)
- **Repo:** [https://github.com/ChanOoDev/specflow-lite](https://github.com/ChanOoDev/specflow-lite)

### Group Project: Dr-Note (EHR System)

As a team in Vibe Code Tours Cohort 1, we built **Dr-Note**, an Electronic Health Record (EHR) system designed for small clinics and healthcare organizations to manage patient records, diagnoses, and prescriptions using **TypeScript**, **Next.js**, **Supabase**, **PostgreSQL**, and **Python**.

- **Repo:** [https://github.com/SiThuTun-mdy/Dr-Note](https://github.com/SiThuTun-mdy/Dr-Note)

My main contributions in the group project included:

- **Infra & CI/CD Pipeline** (`#6`, `#14`): Collaborated on database/infra setup, Vercel deployment, and GitHub Actions (`lint`, `typecheck`, `build`).
- **Role-Based Access Control** (`#27`): Co-implemented role-based access to patient history.
- **Security Hardening** (`#79`, PR `#96`): Identified and fixed a **PostgREST filter injection** vulnerability in the patient search API caused by an unescaped `q` parameter in `.or()`—a concrete reminder that AI-assisted queries must always be reviewed from a security perspective.

### Screenshots

![SpecFlow Lite dashboard](/blog/ChanOoDev/01-dashboard.png)

![SpecFlow Lite projects](/blog/ChanOoDev/02-projects.png)

## 4. Toolbox

### 1. Claude Code (with VibeCode Tour API Key)

**What does it do?**
Claude Code is a terminal-based AI coding agent that reads codebase context, edits multiple files, runs shell commands, and assists with debugging directly from the CLI.

**How did I use it?**
Using the API key provided by VibeCode Tour, I used Claude Code as my primary coding partner for implementing features, aligning TypeScript types/interfaces, debugging errors, and running build/test workflows without leaving the terminal.

**Why do I like it?**
It fits naturally into a terminal-centric developer workflow—I can run commands, inspect real outputs, and iterate end-to-end without being locked into a specific IDE extension.

**What are its limitations?**
Long sessions still suffer from context drift and unexpected rewrites, and you have to stay mindful of token/API usage while keeping tight control over diffs.

### 2. MCP (Model Context Protocol)

**What does it do?**
MCP provides a standardized way for AI tools to connect with external services, local filesystems, databases, and developer tools instead of relying solely on copy-pasted chat context.

**How did I use it?**
I connected MCP servers to give my AI workflow direct access to project files and external context, reducing manual copy-paste friction during development and debugging.

**Why do I like it?**
It makes AI capabilities modular—you can plug in tools without writing custom glue code for every single integration.

**What are its limitations?**
Auth/env misconfigurations and transport or schema mismatches can be painful to debug, and you still have to verify what the connected tool actually returned.

### 3. Prompt Engineering (Spec-First & Scoped Context)

**What does it do?**
Structuring prompts around clear specifications, constraints, and expected outputs keeps AI-generated code predictable and aligned with your architecture.

**How did I use it?**
Instead of one-line prompts like _"build X"_, I broke tasks into **Spec -> Constraints -> Expected Output** across Claude Code and LLM API workflows.

**Why do I like it?**
It is the best bridge between an experienced engineer's system thinking and AI execution speed.

**What are its limitations?**
Vague specs still produce vague code (_garbage-in, garbage-out_), so you have to invest time upfront to write clear constraints.

## 5. Looking Ahead

Even with years of software engineering experience, I am just starting my dedicated journey into **AI Engineering** and **AI Architecture**. There is still a lot I want to learn deeply—especially **LLM evaluations (evals)**, **RAG architecture optimization**, **multi-agent orchestration**, and designing **cost, latency, and security guardrails** for production AI systems.

Next, I want to follow a structured AI Engineer & AI Architect roadmap while expanding `specflow-lite` with deeper MCP and agentic workflows, and building more scalable, production-ready AI systems.

My advice to anyone starting out: do not treat AI like an all-knowing wizard. Start from real daily friction, ship a Micro-MVP within 24 hours, and treat AI like a fast junior teammate whose specs, diffs, and security you still own. The tooling will keep changing—the discipline of owning the outcome will not.
