---
title: "My VibeCode Tours Journey: Learning to Build with AI"
github: AyeNyeinSan22
cohort: 1
date: 2026-12-12
language: en
demo: https://linguify-eta.vercel.app/
repo: https://github.com/AyeNyeinSan22/linguify
tags: [vibecode, claude-code, ai-agents, nextjs]
---

## 1. The Beginning

I am a third-year Computer Engineering student who enjoys learning about software development and AI. Before joining VibeCode Tours, I had already tried Claude and other AI coding tools, but mostly used them to generate code through prompts without following a clear development process.

During my semester break, a friend shared U Lay Ko Ko Ye's post about VibeCode Tours. I decided to join because I wanted to learn how to use AI coding tools better and build applications in a more organised way.

## 2. Challenges

### Challenge 1: Managing Context and Tokens

- **What happened:** As my project grew, AI would sometimes lose track of previous instructions or misunderstand what I wanted.
- **How I debugged it:** I started organising my instructions, providing the right project context, and dividing big tasks into smaller ones.
- **How I overcame it:** The development process became much easier to manage once I treated context as something to actively maintain.
- **What didn't work:** Giving AI a vague, open-ended prompt and expecting it to remember everything from earlier in the conversation.

### Challenge 2: Understanding AI-Generated Code

- **What happened:** When I worked on several features, it was difficult to understand all the changes and keep track of the development process.
- **How I debugged it:** I started planning before implementing major features, then focused on one feature at a time.
- **How I overcame it:** Reviewing the code and testing it before moving forward made each change much easier to reason about.
- **What didn't work:** Accepting every AI-generated solution without understanding it first.

## 3. Achievement – Linguify 🌐

- **Demo:** https://linguify-eta.vercel.app/
- **Repo:** https://github.com/AyeNyeinSan22/linguify

Linguify is an AI-powered English practice application I built during VibeCode Tours. I wanted to create something useful for people learning English, and Linguify brings different English learning activities into one place.

Its main features include an AI English Coach for grammar, vocabulary, and writing feedback; Conversation Practice through real-world scenarios; a Translation Coach; Voice Coach for speaking practice; Flashcards with spaced repetition; CEFR vocabulary from A1 to C2; AI Card Generation; and a Progress Dashboard.

I built Linguify with Claude Code, using Next.js, React, TypeScript, Tailwind CSS, and Groq-powered AI services.

One of the most interesting parts was exploring Claude Code beyond basic prompting. I used plan mode to plan major features before implementation, and experimented with specialized agents, custom skills, and MCP integrations. Instead of asking AI to build everything at once, I worked on smaller features and reviewed the results along the way.

## 4. What I Learned (Toolbox)

### 1) Plan Mode

- **What it does:** Lets me map out a feature's approach before writing any code.
- **How I used it:** Opened plan mode before starting each major Linguify feature.
- **Why I like it:** Prevents AI from going down the wrong path and saves time on rework.
- **Weakness:** Can feel slow when the task is small or obvious.

### 2) Custom Skills

- **What it does:** Gives AI specific instructions and responsibilities for repeatable tasks.
- **How I used it:** Created skills for common workflows like component scaffolding and test writing.
- **Why I like it:** Consistent output without re-explaining the same context every time.
- **Weakness:** Takes time to write well, and bad skills produce bad results consistently.

### 3) MCP Integrations

- **What it does:** Connects AI tools with external services and data sources.
- **How I used it:** Integrated MCP servers to pull in project context and external references during development.
- **Why I like it:** Bridges the gap between what AI knows and what it needs to know.
- **Weakness:** Setup can be fiddly, and not all servers are well-documented.

## 5. What's Next?

- **What I don't know yet:** I still have a lot to learn about scaling AI-assisted workflows across larger codebases.
- **What I want to do next:** Continue contributing to Algora, a browser-based classroom game for learning Data Structures and Algorithms (https://algora.pythonanywhere.com/), and improve Linguify after my exams.
- **One piece of advice for the next person:** Building with AI is not just about writing good prompts — it is about knowing what you want to build, giving AI the right context, and checking the results.

---

A special thanks to U Lay Ko Ko Ye for organising VibeCode Tours. I am excited to keep building useful learning tools with AI.