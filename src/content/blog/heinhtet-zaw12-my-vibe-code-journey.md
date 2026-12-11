---
title: "My Vibe-Code Journey"
github: heinhtet-zaw12
cohort: 1
date: 2026-12-11
language: en
demo: https://bite-balance-88.vercel.app/
repo: https://github.com/heinhtet-zaw12/BiteBalance
tags: [vibecode, journey]
---

## 1. The Beginning

When I got back into mobile development, AI tools were already becoming incredibly powerful. AI had become remarkably capable, and developers everywhere were adapting to a very different way of working.

My own workflow at that point was simple: I'd work on a project in Gemini or ChatGPT, upload screenshots of the UI I was building, then copy the code it gave me and paste it back into my project. It worked, but it meant a lot of manual back-and-forth. To catch up, I started attending community events and webinars run by seniors, listening wide-eyed and a little overwhelmed by how fast everything had moved while I was away. That's where I first heard the term "agentic coding." It sounded exciting, but it meant paying for tools, and some seniors advised starting only once I had a steady income of my own. Then I came across U Lay Ko Ko ye's announcement for Vibe Code Tours on Facebook.

## 2 Challenges

## Challenge 1: Learning Git the way teams actually use it

- **what happened** Before joining Vibe Code Tour, I had very little experience with Git. Things like forking a repository, creating issues, and contributing to a shared project were completely new to me. I was also not familiar with collaborating with a team, as I had mostly worked on projects by myself.
- **How I debugged::** Whenever I wasn't sure what to do, I checked the repository structure, read the instructions, and tried to understand the Git workflow step by step. I also learned by observing how other team members handled issues and contributions.
- **How I overcame it:** By actively participating in the project, I gradually became familiar with forking repositories, working with issues, and contributing through Git. Repeating these steps in a real team environment helped me understand the workflow and become more confident using Git.

### Challenge 2: Managing Context

- **what happened:** At the beginning of the project, I faced challenges managing Claude's context window. Even after starting a new session, reading the CLAUDE.md file and completing just one task could consume around 80% of the available context, leaving limited space for further tasks.
- **How I debugged:**I looked at what was filling the window before any real work began. CLAUDE.md plus the files Claude opened just to understand a single task were using most of the space. The problem wasn't the task itself, it was the overhead around it.
- **How I got past it:**I made two changes. First, I split the work across sub-agents, so each one starts with a fresh context and does one small job. Second, I started using GSD ("Get Shit Done"), a framework that runs heavy research, planning and execution in fresh-context subagents to fight what it calls context rot, the drop in quality as Claude fills its context window.

## 3 Achievement

- **Demo:** https://bite-balance-88.vercel.app/
- **Repo:** https://github.com/heinhtet-zaw12/BiteBalance
- **Screenshot:** ![BiteBalance home screen](/blog/heinhtet-zaw12/home.png)

Bite Balance is an AI-powered calorie tracking app. You snap a photo of a meal or type what you ate, and the app identifies the food, estimates its calories, and labels it healthy or junk. It keeps a daily calorie dashboard with a healthy-versus-junk breakdown, weekly and monthly charts, and a list of the junk foods I eat most. A BMI view is built from the weight, height and goal (lose, maintain or gain) set up in the user's profile.

It's a Flutter app, so one codebase runs on iOS, Android and the web. Supabase handles login and the database, Gemini does the food recognition, Riverpod manages state, and fl_chart draws the analytics. I organised the code with Clean Architecture, feature by feature, keeping the domain, data and presentation layers separate so each feature stays self-contained and easy to change.

I built it with Claude Code, using MCP tools, agents and workflows. I wanted to make the everyday question "was that meal good for me?" quicker to answer than reading nutrition labels.

## 4. What I Learned (Toolbox)

### 1 MCP

- **What it does:**Normally Claude can only see the code and text I give it. With MCP connected, it can use my project's real tools by itself. In BiteBalance, I connected the Dart/Flutter tools and Supabase.
- **How I use it:**All of BiteBalance's login, register and profile data lives in Supabase. The `profiles` table holds weight, height and goal, and it has an RLS policy on it. So when something goes wrong, like a profile not saving, I don't have to paste my schema and policy into the chat anymore. Claude goes and looks at Supabase itself. On the Flutter side, it runs the analyzer and fixes the errors on its own. With ChatGPT I used to copy every error and paste it into the chat, and now I don't have to.
- **Why I like it:**Claude isn't guessing. It looks at the real error and the real table, so a fix is more likely to be right the first time. For someone coming back to mobile development after a break, it saves a lot of time that I used to spend figuring out why an error happens.
- **Weakness:**The Supabase MCP can change a database, not just read it, so I have to be careful. Its own docs say to use it for development and testing only, never with production data. The Dart/Flutter MCP is also still experimental, so its behavior can change after an update.

### 2) Skills

- **What it does:**A skill is a folder with a `SKILL.md` file in it. I understand it as writing down once how Claude should do a job I repeat often. At the start of a session Claude only sees a short description, and it reads the full instructions when it needs them.
- **How I use it:**Facts that are always needed, like the project overview and conventions, go in `CLAUDE.md`. Step-by-step workflows go into separate skills under `.claude/skills/`. The best example in BiteBalance is the skill for adding a new feature. It says to follow the Clean Architecture layout (domain, data, presentation) and to use Riverpod's `AsyncNotifier` for state. I wrote that once, so every new feature now starts the same way.
- **Why I like it:**`CLAUDE.md` is included in every request, so every extra line keeps using up context all the time, and that caused me trouble in Challenge 2. A skill only uses context when it's actually needed, so it's much cheaper.
- **Weakness:**A skill is guidance, not a guarantee. If its description isn't clear, Claude may not use it when I expect it to. I still have to review the code it writes, especially around state management and layer boundaries.

### 3)Agents (sub-agents)

- **What it does:**I think of a sub-agent as a helper Claude with its own separate context from my main Claude. It does one job, like searching the codebase or researching a library, and sends back only a short summary.
- **How I use it:**This is how I solved the context-full problem from Challenge 2. I stopped doing everything in one long session and split the work into steps: research, planning and implementation. GSD helps me organize those steps. For example, while one agent reads through the food log feature, my main session stays clean for the actual change.
- **Why I like it:**Each agent starts fresh, so my main chat isn't filled with search results and file contents I'll never look at again. The answers also come out sharper.
- **Weakness:** Sub-agents aren't free. Their requests use the same usage limit as my main conversation. More agents also means more to coordinate and review. They're only useful when each one has a clearly defined job.

## 5. What's Next

- **What I don't know yet:** So far I've learned how to use AI tools, but I don't really understand what happens inside them. I want to go deeper than that. I'd like to learn about LLMs themselves, and about RAG and fine-tuning, so I can understand how these systems work and not only how to use them.
- **What I want to do next:** I want to build projects that are useful for my community, things that actually help people. I've seen English learning platforms, IELTS preparation tools, and websites for people studying for the ITPEC exam. Seeing those made me want to build something real people can use and benefit from.
- **One piece of advice for others:** Keep trying and don't stop. I'm still trying too.

---

## Acknowledgements

Thank you very much, U lay Ko Ko Ye.

At the time of the tour, everyone was talking about vibe coding and agentic coding, but I didn't have my own income, so I couldn't afford any paid models or paid plans. I kept hearing about Claude and Codex, but I didn't even know what they were. Because of U lay Ko Ko Ye, I got the chance to learn what agentic coding is and to use Claude myself.

Everything you taught us in every session was useful to me. I'm also grateful that you put so much of your own time and money into this community and helped us so much.
