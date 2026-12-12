---
title: "Vibe Code - 101"
github: vibecode-ting
cohort: 1
date: 2026-12-09
language: en
demo: https://app.myanmardev.com
repo: https://github.com/vibecode-ting/myanmardev.com
tags: [claude-code, spec-driven, cloudflare, builder-journey]
---

## I knew how to manage systems. Could I build one?

*From managing systems to building products*

My background is in IT infrastructure and operations. I started as a network engineer and later moved into system administration, working with enterprise infrastructure, SAP ERP, MES, CI/CD, deployment, and production support.

I was used to keeping systems running, investigating problems, and making sure changes did not break production. I understood how systems communicate and why technical decisions must consider real business requirements. Building a complete product from scratch, however, was a different challenge.

I joined Vibe Code Tours Cohort 1 because I wanted to move beyond managing existing systems and start turning my own ideas into working products.

![From IT operations to building software with AI](/blog/vibecode-ting/ops-to-dev.png)

> **"I didn't become a software developer simply by asking AI to write code. I learned to turn real-world requirements into specifications, use AI to implement them, understand the output, troubleshoot failures, and take responsibility for the final product."**

## What changed in the way I build

Claude Code changed my development workflow. I could inspect a codebase, run commands, investigate errors, modify files, and review changes with an AI coding agent working alongside me.

But AI does not automatically understand what I mean. A request like "make the website faster" is not a proper specification. I learned to break work into smaller tasks, provide useful context, review changes, test the result, and control permissions.

I also explored MCP and Agent Skills:

- **MCP:** connects the agent to tools and information, such as PostgreSQL, files, and Git.
- **Skills:** provide reusable instructions for how the agent should approach a task.
- **Context management:** give the agent the information it needs, not everything available.

During an early experiment, my context usage reached around 60,000 tokens quickly. That taught me to be more selective about what I load and when.

![MCP connects tools; Skills guide how the agent uses them](/blog/vibecode-ting/mcp-vs-skills.png)

## The cohort challenged how I think

The learning was not limited to software and AI tools. Some of the most useful moments came from the instructor's explanations, the team leader's guidance, and questions raised by other Cohort 1 members.

A question from someone else could make me reconsider an approach. An explanation could connect a tool or technique to a bigger idea. I found myself thinking beyond "Which prompt should I use?" and asking why a solution made sense, what assumptions it depended on, and what might go wrong.

What I took away:

- **Technical skills:** explore unfamiliar tools and apply them in real projects.
- **Communication and speaking:** explain ideas and technical problems more clearly.
- **Logic and critical thinking:** break problems down, test assumptions, and compare solutions.
- **Mindset:** ask better questions, accept what I do not know, and learn from other perspectives.

> **"The right question can teach you more than a quick answer."**

I am not claiming that a cohort suddenly makes anyone an expert. It made me more aware of how I approach problems and where I still need to improve. That is a lesson I will keep using.

## Team project — CrossMart

CrossMart was our Team-05 project: a Myanmar-focused cross-border marketplace. I contributed to the project as a builder, with a focus on DevOps, deployment, and CI/CD specifications.

**Project snapshot**

- **Platform:** Next.js 15, React, TypeScript, NestJS
- **Data and infrastructure:** PostgreSQL, Prisma, Redis/BullMQ, Supabase, Cloudflare R2, Docker
- **My contribution:** 47 GitHub contributions; 4,055 insertions and 637 deletions (4,692 changed lines, as reported)
- **Team delivery:** 58 issues (51 closed); 161 pull requests (132 merged)

![CrossMart contributor activity from the project report](/blog/vibecode-ting/crossmart-contributors.png)

![CrossMart issue and pull request results from the project report](/blog/vibecode-ting/crossmart-delivery.png)

The project taught me that shared specifications and clear ownership matter. AI tools can help a team move faster, but they cannot replace agreement on what the team is building.

- **Repository:** [Team-05 CrossMart](https://github.com/vibe-code-tours/Team-05-app)

## Individual project — myanmardev.com

My individual project is a platform that gives Myanmar developers subdomains under `.myanmardev.com`, making it easier to publish and share their work.

**What I built**

- Guest-first browsing and Google / GitHub sign-in
- Subdomain creation through the Cloudflare DNS API
- Token packages and promotional codes
- English and Burmese language support
- Admin tools for users, tokens, and orders

**Stack:** Astro 6 · React 19 · Tailwind CSS 4 · Firebase Auth · Firestore · Cloudflare Workers · Cloudflare DNS

![The myanmardev.com subdomain builder interface](/blog/vibecode-ting/myanmardev-app.png)

I underestimated the time needed for Worker configuration, CORS, DNS error handling, and service integration. I also had to think through race conditions, failed token transactions, security rules, retries, and DNS propagation delays.

The platform is running, and I can keep improving it with real users and real feedback.

- **Live application:** [app.myanmardev.com](https://app.myanmardev.com)
- **Repository:** [myanmardev.com on GitHub](https://github.com/vibecode-ting/myanmardev.com)

## More projects and websites

A few other links worth checking out:

[![MyanmarDev main website preview](/blog/vibecode-ting/myanmardev-home.png)](https://myanmardev.com)

- **MyanmarDev:** [myanmardev.com](https://myanmardev.com)
- **MyanmarDev App:** [app.myanmardev.com](https://app.myanmardev.com)

[![Adidas Myanmar Pou Chen project preview](/blog/vibecode-ting/adidas-myanmar-pouchen.png)](https://adidas-myanmar-pouchen.myanmardev.com)

- **Adidas Myanmar Pou Chen:** [adidas-myanmar-pouchen.myanmardev.com](https://adidas-myanmar-pouchen.myanmardev.com)

[![VideoPipeline project preview](/blog/vibecode-ting/videopipeline.png)](https://videopipeline.myanmardev.com)

- **VideoPipeline:** [videopipeline.myanmardev.com](https://videopipeline.myanmardev.com)

## 22 certificates — learning beyond the build

I made time to study the tools and concepts behind this way of working. I earned **22 certificates** covering Claude, Claude Code, Agent Skills, Subagents, MCP, API development, and AI Fluency. I am proud of the effort behind them, and I wanted to keep the full list here.

| Certificate | Certificate |
| --- | --- |
| [Claude 101](https://verify.skilljar.com/c/b8n2bf78rpsv) | [Claude Code 101](https://verify.skilljar.com/c/oja8u8vh2dpk) |
| [Intro to Agent Skills](https://verify.skilljar.com/c/dq8p6ha4k8ug) | [Intro to Subagents](https://verify.skilljar.com/c/z7njv6i5oqec) |
| [Intro to MCP](https://verify.skilljar.com/c/4d5o5wfjnjiy) | [Claude Code in Action](https://verify.skilljar.com/c/7k4nubdc57jz) |
| [Building with the Claude API](https://verify.skilljar.com/c/n65xikp6qrdg) | [Claude Platform 101](https://verify.skilljar.com/c/gisaf73nuwdb) |
| [Intro to Claude Cowork](https://verify.skilljar.com/c/wywh7h55h683) | [MCP: Advanced Topics](https://verify.skilljar.com/c/39zmfhrujpin) |
| [Claude with Amazon Bedrock](https://verify.skilljar.com/c/3hie88nnc5cg) | [Claude with Vertex AI](https://verify.skilljar.com/c/4276xvu3on5r) |
| [AI Fluency: Foundations](https://verify.skilljar.com/c/r2zorpehzqrq) | [AI Fluency for Educators](https://verify.skilljar.com/c/izff4qvmrgc2) |
| [AI Fluency for Students](https://verify.skilljar.com/c/cqgeyrsxq3rb) | [AI Capabilities and Limitations](https://verify.skilljar.com/c/tx5swyigdwr3) |
| [AI Fluency for Small Businesses](https://verify.skilljar.com/c/kjcg6jgjfit3) | [AI Fluency for Builders](https://verify.skilljar.com/c/nin9gsifp3eg) |
| [AI Fluency for Creative Work](https://academy.claude.com/verify/c75e8a8677d549dcd01c4c58430fc185) | [AI Fluency for Nonprofits](https://academy.claude.com/verify/268e002baba08a08b06b5e408e75edcb) |
| [Introduction to Claude Tag](https://academy.claude.com/verify/5400517ec4724c86431c4867ab47c20c) | [Git Essential Training](https://www.linkedin.com/learning/certificates/721bf0ba8e4dbf1520157d28c695963f3fa92ea466b627b7c116fc699c79e799) |

## What I am taking forward

I still have plenty to learn, including GitHub Foundations, Cloudflare Durable Objects, R2, and infrastructure as code. I want to keep improving the products I have started rather than just moving on to the next idea.

For anyone coming from IT operations or infrastructure: you are not starting from zero. Understanding production systems, security, dependencies, troubleshooting, and business requirements is useful when building software.

Vibe Code Tours helped me connect that experience with a new way of building. The projects gave me practical experience, the certificates marked the learning I put in, and the instructor, team leader, and Cohort 1 members challenged me with perspectives and questions I would not have reached on my own.

> **"AI can help you build faster. Knowing what to build, why it matters, and whether it works is still your responsibility."**

Thanks to [@KoKoYe](https://github.com/kokoye2007) for the guidance, Team-05 and [@winnaingsoe6666](https://github.com/winnaingsoe6666) for building CrossMart together, and everyone in Cohort 1 for the questions, discussions, and shared learning.

**Find me:** [Personal site](https://tinghah.myanmardev.com) · [GitHub](https://github.com/vibecode-ting) · [LinkedIn](https://linkedin.com/in/tinghah) · [MyanmarDev](https://myanmardev.com) · [Adidas Myanmar Pou Chen](https://adidas-myanmar-pouchen.myanmardev.com) · [VideoPipeline](https://videopipeline.myanmardev.com)
