---
title: "From Blank Files to Deployed Apps: What I Learned Shipping with AI Workflows"
date: 2026-12-11
author: Tain Sin Moe
github: tainsinmoe04
cohort: 1
language: en
tags: [vibe-coding, claude-code, nextjs, shipping, teamwork]
summary: "How joining Cohort 1 and collaborating on SoulScript in Team 19 changed the way I scope features, write prompts, and ship full-stack web applications."
---

Before joining VibeCode Tours, turning a software idea into a live, working product felt overwhelming. I already knew the fundamentals of HTML, CSS, and JavaScript, and I enjoyed experimenting with interfaces, yet there was always a wide gap between running a local prototype on my machine and shipping a complete, deployed web application that other people could actually use.

Joining Cohort 1 and collaborating with my teammates in Team 19 changed how I approach building software. Instead of spending days stuck on initial setup, folder architecture, or repetitive boilerplate, I learned how to pair structured product thinking with AI coding tools like Claude Code to move from a rough concept to a live deployment quickly.

## Collaborating on SoulScript in Team 19

Working on **SoulScript** with Team 19 was my first real experience shipping code collaboratively under a shared deadline. Until then, most of my projects were solo experiments where I could change files whenever I wanted without worrying about merge conflicts or breaking someone else's work.

In a team setting, process matters just as much as writing code:

- **Breaking down features early:** Rather than trying to build an entire flow in one giant session, we split the application into smaller, testable parts so everyone knew what they owned.
- **Using Git branches and Pull Requests properly:** Practicing terminal commands, creating feature branches, reviewing diffs, and opening clean Pull Requests gave me confidence in standard developer workflows.
- **Shipping an imperfect first version:** We focused on getting the core user journey working end-to-end before polishing every visual detail. Seeing our work come together live taught me that momentum beats waiting for perfection.

That single habit—getting a working baseline deployed early and iterating on it—carried over into everything I built afterward.

## Treating Prompts Like Product Specifications

One of the biggest mindset shifts I had during the tour was changing how I talk to AI coding assistants. Early on, I noticed that vague prompts like "build me a clean dashboard" almost always produced generic layouts and tangled logic that took longer to debug than writing from scratch.

I started treating prompts like concise product specifications instead:

1. **Define the exact stack upfront:** Specifying frameworks and tools clearly—such as Next.js, React, Tailwind CSS, TypeScript, or a FastAPI and SQLite backend—keeps the generated code consistent across files.
2. **Constrain the scope of each step:** Asking for one component, one API route, or one state transition at a time makes it much easier to verify that each piece works before moving on.
3. **Review and test locally after every change:** Instead of accepting five large changes blindly, running the app, checking the browser console, and reading the generated code helped me catch small bugs before they compounded.

When I gave clear structure and concrete constraints, AI stopped feeling like a slot machine and started working like a reliable pair-programming partner.

## What I Built Beyond the Sessions

Once the workflow clicked, I started applying it to personal projects outside the main cohort sessions to push my skills further:

- **Personal Developer Portfolio:** I designed and deployed my own portfolio site using vanilla HTML5, CSS3, and JavaScript on Vercel to showcase my work with clean typography and a minimalist grid layout.
- **Interactive 3D Physics Learning App:** Using Next.js, React Three Fiber, Tailwind CSS, and Framer Motion, I experimented with turning abstract concepts into an interactive visual browser experience.
- **Full-Stack Storefront and Admin Tools:** I built a skincare e-commerce web application complete with a customer booking flow and a Supabase-backed admin dashboard, as well as a lightweight FastAPI and SQLite backend for personal task reminders.
- **Moonlit Lofi Web Platform:** Combining my interest in AI-generated music and web design, I built and deployed a dedicated Next.js web player for my lo-fi audio project.

Each project taught me something new—from managing database schemas and authentication to handling deployment environment variables safely without exposing secrets.

## Practical Lessons for New Builders

If you are just starting out with AI-assisted development, a few simple rules saved me hours of frustration:

- **Keep your environment clean:** Always keep API keys in local `.env` files, verify `.gitignore` before your first commit, and double-check screenshots before sharing them publicly.
- **Design with intention:** Even simple tools feel significantly better when you pay attention to spacing, typography, and clear visual hierarchy rather than relying on default templates.
- **Document what you learn:** Writing down commands, error fixes, and reusable prompt patterns makes every subsequent project faster to start.

## What I Am Building Next

Right now, I am taking these same workflows into a practical real-world problem: researching and building a bundled point-of-sale and e-commerce system tailored for local online sellers who manage orders across social platforms.

My biggest takeaway from VibeCode Tours is simple: you do not need to wait until you know every framework inside out before you start building. Start with a clear problem, ship a small working version, learn from what breaks, and keep iterating.
