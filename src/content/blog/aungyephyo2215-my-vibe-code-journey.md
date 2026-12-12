---
title: "From Visitor Logs to Shipping: My Vibe Code Journey"
github: aungyephyo2215
cohort: 1
date: 2026-12-08
language: en
demo: https://vct-visitor-registration-system.vercel.app
repo: https://github.com/aungyephyo2215/vct-visitor-registration-system
tags: [vibecode, journey, devops]
---

I joined Vibe Code Tours knowing how to provision a server but not how to take an idea from a blank repo to a URL I could send someone. This is the story of closing that gap with one visitor-registration system.

## 1. The start

I came in with a DevOps-leaning background — AWS, Terraform, Docker, Python — and almost no habit of building product UI end to end. That gap is why I joined. Not to collect tutorials, but to ship something real before Demo Day.

Week one felt like drinking from a firehose: Claude Code, git flow, pull requests, issues, a project board. The tooling was not the hard part. Learning to describe a problem clearly enough that the AI — and a reviewer — could act on it was.

What clicked first was seeing this as an **AI development lifecycle**, not a chat window. Plan the change, prompt with a clear done-condition, review the diff, let CI verify, ship, then feed what broke back into the next plan. Treating each cycle as a loop instead of a one-shot prompt is what made the results something I could trust twice, not just once.

## 2. The obstacles

### Obstacle 1: Scope creep in a registration system

- **What happened:** My project, the visitor registration system, started as "log visitors in a spreadsheet." Then came vehicles, visit details, notifications, a dashboard, roles. Every week added one more table.
- **How I worked through it:** I stopped writing features and wrote the flow first — who checks in, who approves, what the guard needs on screen in ten seconds. Anything not on that path became a later issue, not a commit.
- **How I got past it:** A visible project board. Cards moved only when the flow needed them. The AI was fast; the board kept fast from becoming messy.
- **What still needs work:** Notifications still get noisy. I ship the event; I do not yet tune the policy.

### Obstacle 2: Security as an afterthought — until CI said otherwise

- **What happened:** Early builds happily logged too much and trusted the client. A security scan on the repo made that impossible to ignore — finding after finding in my own code.
- **How I debugged it:** I treated every finding like a production incident: reproduce, fix, verify, push. No "we'll harden it later."
- **How I got past it:** Secrets moved out of the repo, input validation tightened, and the scan went from red to green in the PR — not in a wiki page nobody reads.
- **What still needs work:** I want the same checks running on every branch by default, not when I remember to run them.

## 3. What I shipped

- **Demo:** https://vct-visitor-registration-system.vercel.app
- **Repo:** https://github.com/aungyephyo2215/vct-visitor-registration-system
- **Screenshot:** login and dashboard from the project screenshots:

![Visitor registration login screen](/blog/aungyephyo2215/01-login.png)

![Visitor registration dashboard with visit stats](/blog/aungyephyo2215/dashboard.png)

The system handles login, visitor check-in, vehicle records, visit detail, notifications, and a dashboard an operator can actually scan. It deployed to Vercel the same week the security scan passed — the first time my "done" meant a public URL, not a local port.

I also had to stand up and present the work: a 20-slide pechakucha for chapter 3 forced me to cut the story to twenty seconds a slide. Painful. Useful.

## 4. Toolbox — what I actually use

### 1) Claude Code

- **What it does:** Agentic coding in the terminal — reads the repo, edits across files, runs tests, explains diffs.
- **How I use it:** Narrow prompts with a clear done-condition ("make the visitor form validate on submit, keep styles, run the test"). Broad prompts produced broad messes.
- **Why I like it:** Review speed. I spend my time on architecture and edge cases, not boilerplate.
- **Weakness:** It will confidently touch files outside the blast radius if I let it. Diff review is still my job.

### 2) GitHub Projects + Issues

- **What it does:** One board for the whole team — idea → issue → PR → done.
- **How I use it:** Every feature starts as an issue. PRs close it with `Closes #N`. The board is the status meeting.
- **Why I like it:** Scope creep dies in the backlog column, not in a heated Discord thread.
- **Weakness:** Garbage issues in = garbage board out. Writing a good issue takes the same discipline as writing good code.

### 3) Security scanning in CI

- **What it does:** Static checks on every push — the thing that caught my over-trusting client code.
- **How I use it:** Red build = stop. Fix first, features second.
- **Why I like it:** It turns "secure enough" from a feeling into a gate.
- **Weakness:** Noisy findings can train you to click approve. I still read the severity, not just the color.

## 5. What's next

- **What I still don't know:** How far to push infrastructure-as-code for a small app — full Terraform for a side project can be ceremony. I am still finding that line.
- **What I want to build next:** Notification policy that respects quiet hours, and a deploy pipeline where the security scan is required on every push, not optional.
- **One tip for the next cohort:** Write the issue before you write the prompt. If you cannot state the done-condition in one sentence, the AI cannot hit it either — and neither can your reviewer.
