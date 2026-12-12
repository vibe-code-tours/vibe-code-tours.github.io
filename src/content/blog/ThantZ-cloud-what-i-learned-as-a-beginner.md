---
title: "What I Learned as a Beginner"
github: ThantZ-cloud
cohort: 1
date: 2026-12-12
language: en
repo: https://github.com/ThantZ-cloud/Earthquake-Recovery
tags: [vibecode, claude-code, journey, git]
---

## 1. Where I Started

I came into Cohort 1 knowing some JavaScript and React, mostly from tutorials and small practice apps. I could follow along when someone else walked me through a project, but starting one myself was a different story. Every time I opened a blank folder, I spent longer deciding what to do than actually building.

When people started saying "vibe coding", "agents", "MCP" and "skills", I had no idea what any of it meant. It sounded like you type a wish and an app appears. I joined the tour because I wanted to find out what those words really were, and because I wanted to ship something real before Demo Day instead of another tutorial clone.

## 2. The Hard Part: Installing Claude Code

- **What happened:** The install command itself was not the problem. The problem was signing in. After installing, the login step kept failing — the authentication flow would not complete, and I was stuck staring at a terminal that kept telling me I was not logged in while a browser page went in circles. I did not know whether the issue was my account, my network, or something about my machine.
- **How I worked through it:** I retried the login a few times, read the docs again, and compared my steps with what other people in the cohort were doing. Eventually I got through it and the first real session started.
- **What still did not work:** It cost me a couple of evenings before I understood that "installed" and "working" are two different states. For a beginner, an auth error is the worst kind of error, because nothing in it tells you what you did wrong. Looking back, the gap between the tool being on my machine and the tool actually running was the closest I came to giving up before I had built anything.

## 3. What I Built: Earthquake & Recovery

Once Claude Code was running, I used it to build **Earthquake & Recovery**, a bilingual earthquake awareness and disaster-response platform available in Myanmar and English.

It combines a real-time earthquake map using EMSC data, Myanmar dam-risk analysis, location-based alerts and sirens, emergency contacts, educational guides, recovery resources, quizzes, donations, and historical earthquake timelines. There is Supabase authentication for users and an admin dashboard behind it.

- **Repo:** https://github.com/ThantZ-cloud/Earthquake-Recovery

The tech stack is React 19, Vite, MUI, Leaflet and Turf.js on the front, Supabase for authentication and data, an Express/Prisma API with Supabase push infrastructure, and a Capacitor wrapper that puts it on Android with Firebase notifications. It is deployed publicly on Vercel and MIT licensed.

I picked this idea because earthquake information in Myanmar is scattered across different places, and the useful stuff — what to do, who to call, which dam is at risk — should not be hard to find when you need it. Building it was the first time I finished a project that other people could actually open and use.

## 4. What's in My Toolbox

### 1) Claude Code

- **What it does:** It reads and edits the actual project files and runs commands, instead of just handing me a code snippet to paste.
- **How I use it:** I describe the feature I want, let it work through the files, then read the changes before I accept them.
- **Why I like it:** It works inside the project, so when something breaks I can point at it directly instead of copying code in and out of a chat window.
- **Weakness:** It will confidently do the wrong thing when my instructions are vague. The quality of my result depends on the quality of my explanation.

### 2) MCP servers

- **What they do:** They connect the agent to real tools and data outside the chat — databases, APIs, external services.
- **How I use them:** I add a server when the agent needs to check something itself instead of me pasting the answer in.
- **Why I like it:** It turns "I think that API works like this" into a real check, which saves me from guessing.
- **Weakness:** Setup is its own project. When a server does not connect, debugging the config is a separate skill I am still learning.

### 3) Skills

- **What they do:** A skill is a saved set of instructions the agent loads for a certain kind of task, so I do not explain the same process every session.
- **How I use them:** For anything I will do more than once — a workflow, a convention, a way of structuring a feature.
- **Why I like it:** The third run behaves like the first, and a new session does not start from zero.
- **Weakness:** Writing the instructions up front takes effort, and a vague skill produces vague work.

### 4) Git and the GitHub PR workflow

- **What it does:** Git tracks every change, and a pull request is how a change gets reviewed before it lands on the main branch.
- **How I use it:** Branch for each piece of work, commit often, open a PR, let CI and review catch what I missed.
- **Why I like it:** I can experiment without fear — a bad change is one command away from being undone.
- **Weakness:** Merge conflicts still slow me down, and I am faster at committing than I am at writing a useful commit message.

## 5. What's Next

- **What I still don't know:** How the backend pieces fit together at scale. I can wire up an Express/Prisma API with help, but I do not yet fully own the parts behind my own app.
- **What I want to build next:** Keep improving Earthquake & Recovery — real notifications that reach people, and better data for the alert side.
- **One tip for the next cohort:** Get the tools running first and do not let a login screen scare you off. The setup problems feel huge when you are at the start, but they are the smallest part of the journey. The real learning begins the moment the terminal answers you back.
