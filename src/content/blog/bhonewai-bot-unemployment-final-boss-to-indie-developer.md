---
title: "Unemployment Final Boss to Indie Developer"
github: bhonewai-bot
cohort: 1
date: 2026-12-10
language: en
tags: [claude-code, vibecode, journey]
---

## 1. Where I started

Quick lore drop. A senior dev I knew told me, "Just try programming." So I did, and then I just... never stopped trying. PHP and Laravel first. Then JavaScript. Then TypeScript, React, Next.js, C#, .NET... Every time I got comfortable, some tutorial went "bro, you need one more framework," and I fell for it every single time. I helped out on local community projects and learned how real teams ship. My own GitHub, though? One personal project worth showing: an expense tracker. :3 Portfolio of the year, clearly.

For two and a half years I was unemployed and farming in the tutorial zone: learn, collect, lose the path, start over. Even the multi-tenant system from my internship sat unfinished, lowkey haunting me. I tried AI agents to speed things up, but they wrote a lot of code that ignored how my project worked, and I spent more time cleaning up after them than building. Not the vibe. So when I saw a post about Vibe Code Tours, I signed up with one goal: learn to use AI coding _properly_. Spoiler: by the end, I had my first job as a developer. Here's how the boss fight went.

## 2. The hard parts

The Tour was not a cheat code, sadly. My tutorial-zone habits followed me in, and the boss had multiple phases.

### The hard part (1): Night lessons and a brain at 30% battery

- **What happened:** The live lessons ran at night, and my brain was running on 30% battery and pure copium. New tools, new workflows, new terms, chapter after chapter. Halfway through a session I'd realize I'd been nodding along like an NPC without actually following anything.
- **How I got past it:** Oo Lay had shared everything: chapter slides, ops decks, topic decks and guide PDFs. Absolute W. So the live session became my first pass, not my only one. Whatever went over my head at night, I re-read the next day at my own pace.
- **What didn't work:** Trying to absorb everything live. The harder I forced it, the less it stuck.

### The hard part (2): Burning tokens like a billionaire

- **What happened:** I hit my usage limit, then watched the cost number climb like it was trying to go viral. Most of it was pure waste. Long prompts full of instructions the agent didn't need. GSD's full pipeline (discuss, plan, execute, verify, ship) for features the size of a button. Sub-agents I couldn't organize, all burning time and tokens while I tried to figure out who was doing what. Skill issue, honestly.
- **How I got past it:** Smaller sessions. I stopped asking for a whole feature in one go, broke the work into pieces, and cleared the session between them. Less noise in context = better work and way less hallucination. Who knew?
- **What didn't work:** Running the full pipeline on tiny changes. More steps, more tokens, same button.

## 3. What I built

Remember the spoiler? Plot twist: the job wasn't in any stack I had studied. An indie team asked if I could build mobile apps with React Native and Expo. I had never touched either. I said yes anyway.

### Practice rounds: my first two apps

My first mobile app was a tarot app. Yes, a fortune teller. Mobile was new to me, but a lot of it wasn't. TypeScript, file-based routing, auth, state management, rendering, even Tailwind styling all worked like the React and Next.js I already knew. With a harness of Claude Code, MCP servers and skills, I built 80+ screens in about two weeks, wired to the API, with sign-in, rewarded ads and subscriptions through RevenueCat. It passed store review and went live on the Play Store... and then the team dropped it. RIP. Still, shipped is shipped. That confidence carried into the second app, for readers and creators who love novels and chatting with AI characters. This time I spent less time fighting the platform and more time on the product, though it never got published either. Character development, not a release.

### The final boss: an app with real users

Then came the app I work on now, with more than 25,000 real users. Here the hard part isn't building features. It's keeping the thing alive. The app listens to users speak. On Android, speech recognition is whatever the phone maker ships, and many of them just refuse other apps. In Sentry I found one user who tapped the mic about 700 times in 14 hours without a single result. Seven hundred. That person is the most patient human alive and I owe them an apology. Every fallback I stacked on the phone's recognizer cost users another dead tap, so I stopped trusting the phone: Android now checks speech in the cloud from the first tap.

Over-the-air updates let us ship fixes without waiting for store review. My very first one crashed the app at startup because of one missing environment variable. One. 💀 I pushed a fixed update the same day and aged about five years doing it. With real users, "it builds" and "it works" are two very different things.

## 4. What's in my toolbox now

### 1) AGENTS.md and a `learn/` folder

- **What it does:** `AGENTS.md` holds the project's rules, so every session starts knowing how the codebase works instead of waking up with amnesia. The `learn/` folder holds one doc per part of the app, explaining how it was built and why.
- **How I use it:** When a feature is done, the agent writes down what it built, what it tried and what it rejected. Next time, I (or the agent) read that doc first instead of doing archaeology on the code.
- **Why I like it:** I want to understand what I ship. Before this, I spent hours re-learning what the AI did, and I couldn't do anything without it holding my hand. Now I get the code _and_ the lore behind it.
- **Weakness:** Docs only help while they're true. Keeping them updated costs time and tokens, and a stale doc misleads the agent worse than no doc at all.

### 2) Skills

- **What it does:** Skills are packaged know-how the agent loads when a task needs it. I used ready-made ones, like Expo's skills for project structure and native UI, and Figma's skills for turning designs into screens.
- **How I use it:** I install them as plugins and let them kick in on their own. When I start a new screen or a native feature, the agent already follows the platform's recommended patterns.
- **Why I like it:** As a React Native newbie, it's like the framework's own docs whispering in the agent's ear. Fewer "it works, but nobody does it like that" moments.
- **Weakness:** They're generic. They don't know my project, and sometimes they just... don't show up when I need them. Like that one group project teammate.

### 3) MCP servers

- **What it does:** MCP connects the agent to tools outside the code. For me that meant Figma for designs and Sentry for real-user errors.
- **How I use it:** With Figma, the agent reads the actual design instead of guessing from a screenshot. With Sentry, it reads the real crash or error, which is how I found my 700-tap legend.
- **Why I like it:** The agent works from the real source, not from my "uhh so the button is kinda blue-ish" description.
- **Weakness:** It's token-hungry, and what comes back is a starting point, not a final answer. Figma's output still needs adapting to the codebase.

## 5. What's next

- **What I still don't know:** Honestly? Everything under the hood. I can make an app work, but I can't yet tell you _why_ it's slow, where the memory went, or what the phone actually does to draw a single frame. Shipping got me this far. Understanding is the next level.
- **What I want to do next:** I'm not stopping at vibe coding. I want to go back and learn mobile development properly, from the foundations up, and eventually go fully native. I don't know yet if leaving cross-platform is worth it, and that's half the fun of finding out. And mobile isn't the endgame either: game dev is on the list too.
- **One piece of advice:** Say yes before you feel ready. You never know what you can make until you've actually made it. No cap.

Two and a half years in the tutorial zone, and one "yes" got me into the boss room. Unemployment final boss: defeated. GG. Next level loading...
