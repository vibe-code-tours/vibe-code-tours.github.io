---
title: "Thuzar's VibeCode Journey"
github: thuzarthaungsein
cohort: 1
date: 2026-12-08
language: en
demo: https://my-csv-cleaner.vercel.app/
tags: [vibecode, journey]
---

Before VibeCode Tours, AI was my search engine only. I asked ChatGPT or Claude a
question, read the answer, then went back to my editor and wrote the code
myself, line by line. It helped a little, but my day still looked like a normal
developer's day: slow, manual, and full of context switching. This post is
about how that changed.

## Where I started

I am a software engineer working on a microservices platform. A feature rarely
lives in one place. I have to understand several services, how they talk to
each other, and what breaks when one of them changes.

When I first tried AI (Claude Code), I used it in one project folder at a time. I
opened a session in one service, asked my question, stopped it, opened another
session in the next service, and pasted the results from the first session into
the second. It was a bit faster than doing everything by hand, but most of the
glue work was still me. I was the messenger between my own AI sessions.

I joined Cohort 1 because I wanted to learn how to really work with AI, not
just chat with it. Along the way I also went through the Anthropic courses on
Claude Code, Agent Skills, Subagents, MCP, and AI Fluency, which gave me the
vocabulary for what the tour was showing us in practice.

## From one session to many

The first big change was learning that I don't have to run one session at a
time. During the tour I learned to run several agent sessions in parallel and
let them pass work to each other, instead of me copying text between terminal
windows.

Then I found `git worktree` as well. It lets one repository have several branches
checked out at the same time, each in its own folder. So now one agent can
explore a bug in one worktree, another can implement a feature in a second
one, and a third can brainstorm the next change with me. For someone working
across many services, this was the moment AI stopped being "a bit faster" and
became clearly faster, for features, bug investigation, and brainstorming
alike with correct flow of AI usage.

It is not free, though. More parallel work means more output to read. I learned
quickly that I still have to be the reviewer, not just the person who launches
agents.

## Documentation stopped being an afterthought

I'll be honest: I was lazy about documentation. I wrote it after the whole flow
was finished, if I wrote it at all, so it was often incomplete or already out
of date.

The tour changed the order of my work. Now everything starts with a
brainstorm with the AI, whether it's a new feature, a bug fix, an exploration,
or a code review. From there we write a spec, a ticket, the list of changes,
and an implementation plan with references, and only then the code. The
documentation is a side effect of the workflow instead of an extra task at the
end.

At work I took this one step further. I created a separate documentation
repository for the whole platform, covering all services and apps. It keeps
the history and the future plans in one place, so both I and the agents can
see the full picture before touching anything.

## What I built: CSV Cleaner

I built [CSV Cleaner](https://my-csv-cleaner.vercel.app/) as personal project. You
pick a messy CSV, and it validates it, cleans it, optionally enriches it with
country data, and shows a report with charts of what changed. You can download
both the cleaned and the enriched file.

The promise on the landing page is **Your CSV never
leaves your browser. We can't see your data, and no account is needed.**

Additionally, we also implemented team project. What I learned most here was how much a team needs shared rules for its agents.
Before writing code, we agreed on a feature spec, a working agreement, a git
flow, and a `CLAUDE.md` with the architecture rules every agent must follow.
Then we split the work into implementation plans, from the database schema to
the every feature. When every teammate's agent
reads the same rules, the code from different people fits together much more
easily.

## My toolbox

**Superpowers plugin.** This is where my brainstorm, spec, and plan flow comes
from. Every feature in CSV Cleaner, including the move to the browser, has a
dated spec and plan in the repo, so I can still read why each decision was
made. The only downside is that for tiny fixes the full flow feels heavier
than the change itself.

**Custom agents and skills.** In CSV Cleaner I wrote a `data-validate` skill
that describes how validation should work, a `csv-data-normalizer` agent for
the cleaning rules, and a `code-reviewer` agent that checks the pipeline rules
before each commit. In the team project we have a `code-reviewer`, a
`security-auditor`, and a `supabase-schema-architect`. I write the rules once
and every session follows them, instead of me repeating "don't put business
logic in the route handler" again and again. It took me a while to understand
that these are helpers for development, not code that runs in production.

**MCP servers and plugins.** When CSV Cleaner still had a backend, I connected
the filesystem and Postgres MCP servers so the agent could look at real files
and query the database itself instead of guessing. I used the
`frontend-design` plugin for the UI redesign with dark mode and a mobile
layout, and in the team project we added `context7` so the agent reads
up-to-date library docs. The lesson that came with them: secrets go in
environment variables, never in a config file.

## What's next

My one regret is time. I couldn't give the tour as much time as I wanted, so I
didn't build everything I had planned. What I want to build next is developer
support tools. I really enjoy it when I can cut my working time by using AI
well and automating manual flows, and I'd like to share that with other
developers. I also want to learn how to package my own agents and skills as
plugins so my team can reuse them.

If I could give one tip to the next cohort: don't use Claude Code like a
chatbot. Start with a brainstorm and a spec, give your agents clear rules, and
let them work in parallel while you review.

Looking back, the biggest change isn't that I write code faster. It's that my
daily work now finishes on time, and that gives me back personal time to learn
new things. That's what VibeCode Tours gave me.

## Thank you

A big thank you to **Ko Ko Ye** for starting VibeCode Tours and guiding us through
it, and to everyone in **Cohort 1** who joined, shared, and learned together. I
learned as much from your questions, demos, and blog posts as from the lessons
themselves.
