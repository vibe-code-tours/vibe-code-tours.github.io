---
title: "My VibeCode Journey: Building WordGuess"
github: nyeinchan-lwin
cohort: 1
date: 2026-12-09
language: en
demo: https://nyeinchan-lwin.github.io/wordguess/
repo: https://github.com/nyeinchan-lwin/wordguess
tags: [vibecode, journey, wordguess, claude-code]
---

## 1. The Start

I came into this with real development experience, so I wasn't worried about writing code. What I had never done was build _with_ an AI — hand it a task and direct it instead of typing every line myself. The first time I opened Claude Code and typed `/agents` to check my new subagent, it wasn't in the list. The file was right there on disk, but Claude couldn't see it, and I had no idea why. That small moment told me how much I didn't understand yet.

Words like skill, subagent, and MCP were just labels to me when I joined. I could not have told you what any of them actually did. I joined because I wanted to stop reading about this way of working and actually do it — build one real thing and learn where all these pieces fit by using them.

## 2. Challenges

### Challenge 1: A checker that said my work was "too short" when it wasn't

- **What happened:** My project checker kept failing with "Methodology section too short — write 2-4 sentences." But my Methodology section was a full paragraph. I stared at it for a while because the complaint made no sense.
- **How I debugged it:** Instead of guessing, I opened the checker script and read how it actually counted. It looked for a heading matching exactly `## Methodology`, then measured the text under it.
- **How I overcame it:** My heading was `### Methodology — vertical slices` — three hashes, extra words. The checker's pattern never matched, so it counted zero characters. I renamed it to exactly `## Methodology` and it passed. The paragraph had been fine the whole time.
- **What didn't work:** My first reaction was to make the paragraph longer, which was exactly the wrong move. That stuck with me: when a tool rejects your work, find out _how_ it checks before you assume _what_ is wrong.

### Challenge 2: Tools that wouldn't connect

- **What happened:** A run of setup problems. My GitHub MCP showed "failed to connect." The Chrome DevTools MCP wouldn't register. And as I mentioned, my subagent file existed but didn't show up.
- **How I debugged it:** I stopped treating it as one big failure and checked each piece on its own. For GitHub, I ran `gh auth status` and saw my actual access was fine — only the MCP connection was broken. For the subagent, I realized Claude Code had scanned the folder before my file existed.
- **How I overcame it:** I leaned on the `gh` CLI to publish, so a broken MCP never stopped me. Restarting Claude Code made it re-scan the folder, and the subagent appeared. And I started testing connections early instead of at the final publish step.
- **What didn't work:** Trying to fix the GitHub MCP head-on ate time I didn't need to spend. The lesson was to separate "does my access work" from "does this one connection work," and to always keep a simpler fallback within reach.

## 3. The Win

I built **WordGuess**, a Wordle-style game: guess a hidden word (4–7 letters) in six tries, with green, yellow, and gray feedback on each guess and an on-screen keyboard.

- **Demo:** https://nyeinchan-lwin.github.io/wordguess/
- **Repo:** https://github.com/nyeinchan-lwin/wordguess
- **Screenshot:** the menu, a game in progress, and the result screen.

![WordGuess menu with colour rules, themes, word length and game modes](/blog/nyeinchan-lwin/wordguess-01-menu.png)

![A game in progress with two guesses above the on-screen keyboard](/blog/nyeinchan-lwin/wordguess-02-game.png)

![Result screen showing Solved in 3 with stats and a Share button](/blog/nyeinchan-lwin/wordguess-03-result.png)

It's plain HTML, CSS, and JavaScript — no framework, no build step, nothing to install — deployed on GitHub Pages. I built it in small slices: the menu first, then the game, then a polish pass, committing after each one. Once it was live, a few people actually played it and told me what they thought, and I kept improving it from there. The part that surprised me most was watching people get stuck on things I assumed were obvious. Thinking the rules were clear is not the same as them being clear.

## 4. What I Learned (Toolbox)

### 1) Skill — `design-system`

- **What it did:** Held my whole visual language — color tokens, spacing, tile and key styles, contrast rules — as reusable instructions.
- **How I used it:** Claude read it before touching any UI, so every value came from a named token instead of a number typed inline.
- **Why I liked it:** The game stayed visually consistent without me re-explaining the design each time.
- **Weakness:** It only helps as much as you define it. A vague skill gives vague results.

### 2) Subagent — `design-reviewer`

- **What it did:** A read-only reviewer that checked the UI after each slice for consistency, accessibility, and dead code.
- **How I used it:** I ran it before deploying, and it reported back without being able to touch the files.
- **Why I liked it:** It caught a real accessibility problem I would have shipped — a keyboard color sitting at only 2.7:1 contrast, which I darkened to 4.8:1 to pass WCAG AA.
- **Weakness:** Read-only by design, so it finds the problem but leaves the fix to you.

### 3) MCP — GitHub

- **What it did:** Connected Claude to GitHub to confirm access and help publish.
- **How I used it:** Registered it at setup to check authentication before pushing anything.
- **Why I liked it:** The idea is clean — one connection and the AI can reach a system outside itself.
- **Weakness:** It was unreliable for me, which is the whole reason keeping the `gh` CLI as a backup mattered.

### 4) Methodology — vertical slices

- **What it did:** Split the build into small pieces I could run and see, instead of one large attempt.
- **How I used it:** Each slice was playable on its own, and I committed after finishing it.
- **Why I liked it:** I was never stuck staring at one giant broken thing, and the commit history ended up telling the whole story.
- **Weakness:** It takes discipline not to run ahead and build three things at once.

## 5. Going Forward

- **What I still don't know:** How to build my own MCP server properly — I only connected existing ones — and how much work a second language mode would really be.
- **What I want to do next:** Build the Japanese mode I had in mind at the very start.
- **One tip for the next person:** Build in small slices and commit each one, and test your tools early instead of at the finish line when you're out of time. And when a checker rejects your work, read how it checks before you assume what's wrong — it saved me more than once.
