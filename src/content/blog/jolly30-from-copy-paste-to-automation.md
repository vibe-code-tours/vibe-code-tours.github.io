---
title: "From Copy-Paste to Automation: My Vibe Code Tour Journey"
github: Jolly30
cohort: 1
date: 2026-12-06
language: en
demo: https://www.tiktok.com/@mr.cheese202
repo: https://github.com/Jolly30/Quote-Auto-Poster
tags: [vibecode, journey, automation, claude-code]
---

For a long time, my coding style was copy-paste. I would find a snippet that
looked right, paste it in, tweak it until it ran, and move on. My computer
science background taught me how to read code, but shipping something of my
own always felt out of reach. Then n8n got popular, and I fell in love with
the idea of automation — a workflow that runs itself while you sleep. I
wanted to build one of my own, but every tool I tried assumed I already knew
how to work with AI. When Vibe Code Tour Cohort 1 opened, I joined with
almost no practical knowledge of agents. I did not know what a skill or an
MCP server was, I had no idea how to manage a context window, and my only
experience with AI was a limited desktop chat app where I guessed at what to
feed it and worried about burning tokens.

## 1. Where I started

I could write code, but only by borrowing it first. That style worked for
assignments and broke down for real projects, because a real project needs
decisions, not just snippets. I knew the basics of git — add, commit, push —
but I had never dealt with branches colliding or conflicts to resolve.
Automation was the thing I cared about most: I had seen what n8n could do and
wanted that power in something I built myself.

The tour gave me a way in. The mental model that changed everything for me
was simple: AI is not a chat box you ask for answers, it is a junior
teammate you manage. You decide the goal, you review the work, you keep the
rollback one command away. Everything else in the program — agents, skills,
MCP, context management — grew out of that one idea.

## 2. The hard parts

### The hard part (1): The context window — what to feed the agent, and what to leave out

- **What happened:** Early on, I treated the context window like a storage
  closet. I pasted whole files, long error logs, and old conversations into
  every prompt, coming from a desktop AI experience where whatever I did not
  paste, the model never saw. The agent got slower, vaguer, and started
  repeating suggestions I had already rejected.
- **How I worked through it:** I started writing three things before every
  run — the goal, the relevant files, and what "done" looks like — and let
  the agent read the files itself instead of pasting their contents.
- **How I got past it:** One task per session, and a fresh session whenever
  the task changed shape. A commit before every run meant a bad output cost
  me one command, not one evening. I also keep a markdown file as a running
  history of the work — what is done, what is left, where the last session
  stopped — so a fresh session with a clean window can pick up without me
  re-explaining everything. The file remembers; the context window does not
  have to.
- **What still did not work:** Long sessions where context piled up. The
  agent's answers got fuzzy before mine did, and the cheapest fix was always
  the same — start over with a clean window.

### The hard part (2): Loop engineering without hallucination

- **What happened:** I wanted the loop of "ask, edit, check, repeat" to run
  smoothly, but my early loop was trust-based. I asked the agent "did this
  work?" and it said yes. The video was missing, the script had crashed —
  the agent was confidently wrong, and I had built no way to catch it.
- **How I worked through it:** I made the loop verifiable instead of
  conversational. Every step had an observable result: the script exits with
  a status code, the output file exists, the duration matches, the frame
  actually contains the text. The agent had to show evidence — command
  output, file listing, a screenshot — not a summary of what it believed.
- **How I got past it:** I stopped asking yes/no questions and started
  asking for artifacts. "Show me the last twenty lines of the run" beats
  "is it fixed?" every time, because a hallucination cannot fabricate a file
  that is not there. Git taught me the same lesson: when the agent's edits
  collided with mine and produced conflicts, it untangled them most of the
  time — but only when I checked the merged result instead of trusting the
  sentence "conflicts resolved".
- **What still did not work:** Anything I could not check myself. Where I
  had no definition of done, no amount of loop engineering saved me — the
  agent simply filled the gap with confident guesses.

### The hard part (3): Burmese text inside a video pipeline

- **What happened:** The core of my project is rendering Myanmar quotes as
  captions on video. FFmpeg's `drawtext` mangled the text — stacked vowels
  and consonants came out in the wrong order, characters overlapped, and the
  beautiful script looked broken. Installing more fonts did not help.
- **How I worked through it:** I dug into why: proper Myanmar Unicode
  shaping needs HarfBuzz, which `drawtext` does not do. I had the agent
  research options with me until we found the path — render the text in
  headless Chrome, where HarfBuzz shapes it correctly, then composite that
  overlay onto the footage with FFmpeg.
- **How I got past it:** The pipeline now renders captions through Chrome
  and HarfBuzz with `drawtext` kept only as a fallback. The first video where
  the Burmese text sat perfectly was the moment the whole project felt real.
- **What still did not work:** Edge cases — very long quotes and unusual
  punctuation still need manual tuning of font size and line breaks. Fully
  automatic layout for every quote remains unsolved for me.

### The hard part (4): Finding sources that are actually free to use

- **What happened:** Every video needs background music, and this turned out
  to be the hardest unsolved problem in the project: there is no free music
  API you can simply call. Every library I found either wanted money, wanted
  an account and manual downloads, or buried its license terms in conditions
  that forbade automated use. For a pipeline that must run unattended, "free
  to listen" and "free to grab by API" are two very different things.
- **How I worked through it:** I spent more time researching sources than
  writing code at this stage — checking what Mixkit, Pexels, and others
  actually allowed, whether a download link could be fetched by a script,
  and whether the license survived reposting on TikTok.
- **How I got past it:** I did not find a real solution. I worked around it:
  the pipeline downloads free vertical clips from Mixkit's CDN without
  needing an API key, and the music lives in local category folders
  (`music/romance/`, `music/sad/`, and so on) that the script picks from.
  Bundling the music locally means the pipeline does not depend on a source
  I cannot trust.
- **What still did not work:** The core question stays open — I never found
  a truly free, scriptable music API that fits the license requirements. If
  one exists, I would swap the local folders for it tomorrow.

## 3. What I built

**Quote-Auto-Poster** is the automation I dreamed of when I was watching n8n
workflows: a fully automated TikTok video generator that needs no
maintenance. It picks the least-used quote from a curated database of 200+
Burmese quotes across four categories, downloads free stock footage, renders
the quote with correct Myanmar typography, mixes in category-matched music,
and posts it daily — all from one script and one scheduled job.

- **Demo:** https://www.tiktok.com/@mr.cheese202
- **Repo:** https://github.com/Jolly30/Quote-Auto-Poster

The pipeline runs unattended: quote selection from SQLite, font detection,
background video and music, HarfBuzz text rendering, FFmpeg composition at
1080×1920, upload to a public CDN, and scheduling through Buffer to TikTok.
It is 100% free and runs on a schedule, so daily content ships whether or
not I open my laptop. Quote-Auto-Poster is the proof of the change: a
project this size used to be a someday item, and it became a working,
posting, real thing.

## 4. What's in my toolbox now

### 1) Claude Code

- **What it does:** An agent that reads, edits, and runs the actual project
  instead of just talking about it.
- **How I use it:** Goal and constraints written first, one task per
  session, a commit before every run, and evidence — not summaries — when I
  ask whether something works. I only knew basic git going in, so I leaned
  on it for branch juggling and conflict resolution — it solved conflicts
  most of the time, as long as I reviewed the merged code afterwards.
- **Why I like it:** It works where the work lives — the terminal, the
  repo, the test run — so the feedback loop is immediate.
- **Weakness:** It will confidently do the wrong thing when my instructions
  are fuzzy. The quality of the output tracks the quality of my thinking.

### 2) MCP servers

- **What they do:** MCP connects the agent to real tools and data outside
  the chat window. In my project, the config file wires up a SQLite MCP
  server pointed at `quotes.db`, so the agent can query the quotes,
  post-history, and analytics tables directly instead of me writing SQL or
  copying rows around by hand.
- **How I use it:** Inside the project, that server is how the agent checks
  for duplicate quotes, counts what has already been posted, and pulls
  analytics. For research, I let the agent use its connected tools to look
  things up itself — license pages, API docs, the HarfBuzz question —
  instead of me pasting links and hoping the answer was still true.
- **Why I like it:** It turns "I think this is how that API works" into
  "let me check", which kills a whole class of hallucinated answers.
- **Weakness:** Every new server is more configuration and more surface
  area to debug when something misbehaves — my own config even points at a
  local file path that only works on my machine.

### 3) Skills

- **What they do:** A skill is a reusable set of instructions the agent
  loads when a task matches it, so I never explain the same process twice.
- **How I use it:** My project ships a `quote-auto-poster` skill that tells
  the agent how to manage the database and run the pipeline — which tables
  exist, how to find or add quotes without creating duplicates, how to read
  post history and analytics, and the rule to always confirm before
  deleting. I also keep a custom agent definition alongside it for the
  pipeline work.
- **Why I like it:** Consistency. The third run of a task behaves like the
  first, and new sessions do not start from zero.
- **Weakness:** Up-front setup cost — you write the instructions before you
  know every case they will face, and a vague skill produces vague work.

## 5. What's next

- **What I still don't know:** How far this style of building scales — I am
  comfortable automating a video pipeline, but infrastructure, backend
  services, and production-grade reliability are untested territory for me.
- **What I want to build next:** More free, self-running automations — the
  pattern of "build once, runs forever" is now the only way I want to build.
- **One tip for the next cohort:** Feed the agent less and check it more.
  You do not need to know every concept at once — I started without knowing
  what agents, skills, or MCP even were. Define what "done" looks like in
  terms you can verify yourself, commit before every run, and let the loop
  run on evidence instead of trust. The tools change weekly; the discipline
  of steering and checking does not.
