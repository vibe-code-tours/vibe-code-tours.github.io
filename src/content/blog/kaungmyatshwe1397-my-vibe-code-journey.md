---
title: "My Vibe Code Journey: From Code Completion to Coding Agents"
github: kaungmyatshwe1397
cohort: 1
date: 2026-11-11
language: en
demo: https://kaungmyatshwe1397.vercel.app
repo: https://github.com/kaungmyatshwe1397/my-portfolio
tags: [vibecode, journey, claude-code, mcp, prompting]
---

## 1. Where I started

Before joining Vibe Code Tours, I was learning software development and mostly used AI for code completion and occasional help while coding. I would be in the middle of writing something, accept a suggestion, or ask a coding assistant about a piece of code. That was useful, but I wanted a more systematic way to work with AI. I joined Cohort 1 to learn what that could look like in practice.

During the tour, I got comfortable using a coding agent from the terminal and started to understand how agents, skills, workflows, and MCP fit into development. The biggest change was in how I approached a task. I used to reach for AI when I needed help with the code in front of me. Now I also think about what context to give the agent before it starts and how I will check its work afterward.

## 2. What I struggled with

### Finding my place on a team

I came into the tour more comfortable working on my own. On a team, I found it hard to figure out where I could contribute, and it hurt to feel that I wasn't pulling my weight. Being comfortable with individual coding tasks only got me so far when the work depended on knowing what everyone else was doing.

Watching my teammates build together helped me understand a part of software development I had less practice with. A piece of work has to fit with what other people are doing, and finding out where you can help is part of the job. I still want to get better at contributing early in a team project. For me, that starts with asking where I can take ownership and making sure the team knows what I’m working on.

### Feeling overwhelmed by everything there was to learn

There were a lot of tools and ideas to absorb at once. Trying to keep up with all of them made it harder to tell what deserved my attention. I could recognize the names of more tools and still be unsure what to do next.

Our mentor KOKOYE helped by giving us an order to follow and pointing out where to focus. Knowing which topics could wait made it easier to stay with the task in front of me long enough to understand it. I still have a long list of things I want to learn, but I can work through that list by picking a concrete task and learning what I need to finish it.

## 3. What I built

I built a personal developer portfolio to give people one place to see my work, the technologies I use, and my certifications. It’s a scroll-driven site built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. The GitHub section pulls in my contributions and pinned repositories through the GitHub API, so visitors can see what I’ve been working on. I also put together a short slide deck on the design and technical choices behind the site.

The portfolio gave me a project against which I could judge the workflows I was learning. It had real decisions about layout, motion, and data, and I could see the result in the browser. It was also small enough to make the cost of an elaborate planning process obvious. I could use a brief spec to clarify what a section should do and a screenshot to show the visual direction.

- [Live portfolio](https://kaungmyatshwe1397.vercel.app)
- [Source code on GitHub](https://github.com/kaungmyatshwe1397/my-portfolio)
- [Portfolio presentation](https://kaungmyatshwe1397.github.io/my-portfolio/)

## 4. What went into my toolbox

### Claude Code, 9Router, MCP, and plugins

Claude Code was my main introduction to working with a coding agent in the terminal. I also tried 9Router to work with models from different providers and explored MCP and plugins to see how I could give an agent the tools it needed. Having more options was useful for learning, though it was easy to spend time exploring the setup when I already had enough to move ahead with the task.

### Interview Me and my own code review skill

My favorite skill was Addy Osmani’s `interview-me`. I like the way it gets the agent to ask questions before writing a plan. When I have a rough idea, answering those questions helps me put into words what I want and where I’m still undecided. [Interview Me skill](https://github.com/addyosmani/agent-skills/tree/main/skills/interview-me)

I also wrote a code review skill that looks at reliability, scalability, security, and dead-code elimination. Those criteria give me a consistent starting point for reading a review. I still need to look at the findings in context and decide which changes matter for the project.

### Spec Kit and prompting with examples

I tried GitHub’s Spec Kit to get experience with specification-driven development. I liked working out the requirements before asking an agent to implement them. The full workflow added more planning than I needed for a portfolio. For another project of this size, I’d start with a short spec and add detail as questions come up. [GitHub Spec Kit](https://github.com/github/spec-kit)

Most of my prompts were zero-shot or one-shot. I still use those approaches for simple tasks. As I got more comfortable, I started giving the agent more examples when the output was harder to describe. A code sample can show the style I want, a sample response can show the format, and a UI screenshot can make a visual requirement easier to communicate. The examples have to be relevant to the task, so I choose them based on what the agent needs to see.

## 5. What I want to do next

I kept learning after the tour and completed the AWS Certified AI Practitioner and AWS Certified Cloud Practitioner exams. I’m now learning LangChain and the Claude API. I want to build agent workflows both from scratch and with a framework so I can understand the trade-offs. I’m especially interested in retrieval-augmented generation (RAG), evaluating agent behavior, and making the steps around model calls deterministic wherever possible. I also want to learn how to deploy these systems in the cloud and keep them running reliably.

Over the next year, I hope to launch software that integrates AI, build agents people can use, and find work as an AI engineer. I’m also preparing for the AWS Certified Generative AI Developer exam.

My advice to the next cohort is to pick one task you can finish and decide how you’ll check it before you begin. Having a result you can actually inspect makes it easier to see what you learned and choose what to try next.
