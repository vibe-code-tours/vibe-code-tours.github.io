---
title: "From Scattered Tutorials to Shipping Real Projects"
github: HlaingThinPhyu
cohort: 1
date: 2026-12-11
language: en
tags: [vibecode, journey, mcp, claude-code]
---

## 1. Where I Started

I joined the Vibe Code Tour because I wanted to learn vibe-coding in a
structured way, together with a community. There are so many resources
scattered around the internet, and I felt overwhelmed about where to even
start. I also didn't want to only watch tutorials. I wanted to build
practical projects while I was learning.

My background is in building websites, mostly backend with some frontend,
plus databases and cloud. I'm now returning to the industry after a career
break, during which I upgraded my education. The way software gets built has
changed a lot while I was away, so I wanted to catch up by learning how to
build agents and vibe-coded apps.

## 2. Challenges

### Challenge 1: My first project hit a wall (data privacy and scraping)

- **What happened:** I started with a price comparison platform that would
  show prices from different vendors in one place. I wrote a prompt that
  explained my idea and described every feature I wanted in detail, and I
  gave it the links of the websites I wanted to compare. But most of those
  sites wouldn't let the tool extract data, so product searches returned no
  usable results. Data privacy and scraping restrictions made it impossible
  to continue.
- **How I debugged it:** I tried the links one by one to see which sites
  would return anything, and looked for an existing MCP or tool that could
  solve the problem. I couldn't find one.
- **How I got past it:** I didn't solve it. I decided to stop this project
  and change direction, which led to Skincare Bestie (see Challenge 2).
- **What didn't work:** The whole approach. No tool or MCP I found could
  reliably get product data from those websites. It was frustrating to drop
  the project, but it taught me to check where the data will come from
  before building anything.

### Challenge 2: Finding a legitimate source of live shopping data

- **What happened:** For another idea, My friends and I are shopaholics, and we're always
  discussing what to buy, where to buy authentic products, and at reasonable
  prices. So I still wanted live data, just from a legitimate source. For this project, I just chose one topic, skincare rather than all categories. 
- **How I debugged it:** I researched with Claude and other AI chats to find
  which MCP servers could provide real, live data for shopping. I tested suggested MCPs and got API keys to connect and finally chose Tavily MCP. 
- **How I got past it:** MCP gave me a proper way to get live product
  information without scraping vendor sites myself. That became the
  foundation of Skincare Bestie.
- **What didn't work:** The data is still not fully reliable. Sometimes the
  results that look real turn out to be fake, and sometimes no data comes
  back at all. I also had to check that the purchase links actually work and
  lead directly to the product, because even though a recommendation list is realistic, the links are not working if the
  link is broken or goes to the wrong page.

### Challenge 3: Debugging MCP issues on Skincare Bestie

- **What happened:** Along the way I hit technical issues with MCP and some misleading built even when I gave instruction in the prompt. I had to tell clearly
what I want to add with steps and what not to do: restrictions.
- **How I debugged it:** I used both Claude and GitHub Copilot. I checked
  every response instead of trusting it, and I gave instructions that were
  as clear and fully described as I could make them.
- **How I got past it:** By checking and approving the processes of what Claude will do saved me more time than building all the project automatically. 
I checked along the way and tested the whole flow again and again.
- **What haven't finished yet:** There are still a lot of skills already built in at Claude and many public skills, agents other people released. I am yet
keeping to look for these newest tools and finding out to know where to use the relevant ones.

## 3. What I Built

### Skincare Bestie (personal project)

Skincare Bestie is a web app that recommends skincare products. You narrow
things down with a structured filter UI, and the app researches real products
live through an MCP server rather than relying only on what the AI model
already knows. It's built with Next.js and the Anthropic API, with in-memory
caching so the same lookups aren't repeated. 

- **Demo:** (https://skincare-bestie.vercel.app/)
- **Repo:** (https://github.com/HlaingThinPhyu/skincare-bestie)

### Personal Analytics Dashboard (group project)

With my team I worked on Personal Analytics, a multi-module web app that
brings daily finances, workouts, tasks, focus sessions and reminders into one
dashboard, plus an AI chatbot (Google Gemini) that gives insights across all
that data. It's built with Next.js, TypeScript, Tailwind CSS, shadcn/ui,
Supabase (PostgreSQL, Auth, Realtime) and deployed on Vercel.

My part was the **Task module**: Create tasks with priorities and due dates,
filter by status, sort by priority. Created schema design, CRUD
modals, category management, analytics.I was also responsible for the
testing workflow and for debugging issues across the project. 

- **Demo:** https://personal-analytics-amber.vercel.app
- **Repo:** https://github.com/team11-hub-coder/personal-analytics

## 4. What I Learned (Toolbox)

### 1) MCP (live data for Skincare Bestie)

- **What it does:** Connects an AI app to real tools and live data outside
  the model.
- **How I used it:** In Skincare Bestie, an MCP server does the live product
  research, which solved the data problem that stopped my first project.
- **Why I like it:** Recommendations come from current information, not just
  the model's memory. It also gave me a legitimate alternative to scraping.
- **Weakness:** It caused my hardest technical issues, and setting it up and
  debugging it took patience and research across different platforms.

### 2) Claude Code, with Skills and CLAUDE.md

- **What it does:** An AI agent that works inside the actual codebase,
  reading and editing real files. Instructions like CLAUDE.md files and
  skills tell it how to work, so it follows the same approach every time
  instead of me explaining it again in each session.
- **How I used it:** On Skincare Bestie I created an `add-product` skill
  , so adding a product followed the same steps each time.
  On the Personal Analytics group project I built my part with Claude Code.
  The repo has a CLAUDE.md with the team's conventions, and we worked on
  feature branches and opened pull requests for review before merging.
- **Why I like it:** A focused skill is easier to remember and safer to use
  than a large collection of unfamiliar tools, and shared project rules
  keep the whole project's work consistent.
- **Limitation:** A skill can become outdated, and it may not cover every
  framework or edge case. The agent still needs clear instructions, and I
  still have to review what it writes.


### 3) Checking AI with AI (and with myself)

- **What it does:** It isn't a tool but a habit: I used Claude and GitHub
  Copilot side by side for various functions and verified every response.
- **How I used it:** When MCP issues came up, I compared both tools' answers,
  tested each suggestion, and wrote prompts with as much clear detail as I
  could.
- **Why I like it:** It stopped me from blindly trusting one answer.
 Building with one and checking with another gave the independent reviews most of the time
 and gave you more point of views.
- **Weakness:** It's slower than accepting the first answer, and it only
  works if I understand enough to judge the result.

## 5. Looking Ahead

This journey taught me to do first and learn along the way. When I just
started building, I learned much more than when I tried to understand
everything beforehand.

- **What I still don't know:** I had used AI assistance in development before,
  but this was the first time I used AI coding for real projects. I still
  haven't properly used agents, skills and other components in my daily work.
  I also want to get better at managing the context window, so the AI stays
  focused and accurate in longer sessions.
- **What I want to build next:** I want to keep building, using agentic
  coding and practicing vibe-coding more effectively. 
- **One piece of advice for the next cohort:** Everything is moving fast and
  changing all the time, so don't wait until you feel ready. Start, keep
  learning, and that mindset will take you somewhere and give you ideas.
