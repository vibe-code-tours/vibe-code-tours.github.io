---
title: "My VibeCode Journey"
github: Yarzarmyomin97
cohort: 1
date: 2026-12-12
language: en
demo: https://yarzarmyomin.vercel.app
repo: https://github.com/Yarzarmyomin97/dev_portfolio
tags: [vibecode, journey]
---

## 1. The Beginning

Before joining Vibe Code Tour Cohort 1, I was a Mobile Application Developer who primarily used chat-based AI tools like ChatGPT to assist with development tasks. Although these tools were helpful, I wanted to explore beyond simple AI conversations and understand how AI agents could work more independently and effectively.

My main goal in joining the Vibe Code Tour was to gain hands-on experience with MCP (Model Context Protocol), Skills, Agents, Subagents, and Agentic Workflows, and learn how to apply them to real-world projects.

I wanted to move beyond simply asking AI to write code and start building a more structured, reliable, and efficient AI-powered development workflow.

## 2. Challenges

### Challenge 1: Vague Prompts and AI Hallucinations

- **What happened:** I initially gave AI broad instructions such as "Implement this feature" or "Fix this bug." Sometimes, it generated unnecessary components, modified existing functionality, or introduced incorrect implementations based on outdated information.
- **How I debugged it:** I reviewed the generated code, checked debug logs and browser console errors, and investigated the root causes instead of blindly accepting AI-generated changes. I also discovered that some implementations relied on deprecated APIs or outdated library patterns.
- **How I overcame it:** I created a CLAUDE.md file to provide project-wide instructions, used Context7 MCP to look up up-to-date library documentation, and improved my prompts by specifying the task scope, constraints, and expected behavior with examples.
- **What didn't work:** Asking AI to "build the entire application" in one go was not effective. It often produced implementations that required significant corrections and made it difficult to maintain consistency.

### Challenge 2: Managing Token Usage and Context Windows

- **What happened:** As conversations became longer and contained more project details, the quality of generated code sometimes declined. Implementing large features in a single session also consumed more tokens and made it difficult to identify where problems were introduced.
- **How I debugged it:** I separated planning from implementation and broke large features into smaller, manageable tasks. This made it easier to review changes and identify issues at each stage.
- **How I overcame it:** I adopted a plan-first workflow: create a plan, review and approve it, implement one task at a time, update the project state log, test the changes manually, and commit and push only after verification.
- **What didn't work:** Applying multiple AI-generated changes without testing them individually sometimes introduced new bugs and made debugging more complicated.

## 3. The Win: Building My Developer Portfolio

My biggest achievement during this journey was building a modern, single-page developer portfolio using Next.js 16, React 19, and Tailwind CSS 4.

The portfolio features a glassmorphism design system, an animated aurora-gradient background, three switchable color palettes, light and dark modes, and visitor analytics powered by Vercel Analytics.

Beyond the visual design, this project gave me an opportunity to apply what I learned about structured prompting, project instructions, documentation lookup, and iterative development with AI.

Instead of treating AI as a tool that simply generates code, I started using it as part of a more organized development process—one that combines planning, implementation, testing, and human review.

- **Demo:** https://yarzarmyomin.vercel.app
- **Repo:** https://github.com/Yarzarmyomin97/dev_portfolio
- **Screenshot:**

![Hero Section](/blog/Yarzarmyomin97/desktop-hero.png)
![Projects Section](/blog/Yarzarmyomin97/desktop-projects.png)
![Experience Section](/blog/Yarzarmyomin97/desktop-experience.png)
![About Section](/blog/Yarzarmyomin97/desktop-about.png)
![Contact Section](/blog/Yarzarmyomin97/desktop-contact.png)

## 4. What I Learned (Toolbox)

### 1) Claude Code + CLAUDE.md / state.md Workflow

- **What it did:** Claude Code helped me work with my codebase, while CLAUDE.md provided persistent project instructions and state.md helped track implementation progress and the current project state.
- **How I used it:** I defined project conventions and constraints, planned tasks before implementation, updated the state log as work progressed, and used smaller tasks to keep development manageable.
- **Why I liked it:** It made AI-assisted development more structured and consistent. I could maintain project context without relying entirely on a long conversation history.
- **Weakness:** Project instructions and state logs need regular maintenance. If they become outdated or too large, they can create confusion instead of helping.

### 2) Context7 MCP: Up-to-Date Library Documentation

- **What it did:** Context7 provided access to relevant, up-to-date library documentation, helping reduce the risk of using deprecated APIs or incorrect implementation patterns.
- **How I used it:** When implementing features or working with unfamiliar APIs, I used Context7 to look up documentation for the libraries and frameworks involved.
- **Why I liked it:** It helped bridge the gap between AI-generated suggestions and the actual documentation, especially when the model's built-in knowledge was outdated.
- **Weakness:** Documentation lookup does not guarantee a correct implementation. I still needed to review the generated code, verify compatibility, and test the results.

### 3) Playwright MCP: Browser Testing

- **What it did:** Playwright MCP enabled AI-assisted interaction with a browser, making it useful for checking application behavior and validating user flows.
- **How I used it:** I explored using browser automation to inspect the application, interact with UI elements, and verify whether implemented features behaved as expected.
- **Why I liked it:** It connected AI-assisted coding with browser-based validation, helping move the workflow beyond generating code alone.
- **Weakness:** Browser testing still requires well-defined test scenarios. Passing a few browser checks does not guarantee that every feature, edge case, or responsive layout works correctly.

## 5. Looking Ahead

- **What I still don't know:** I am still exploring how to design more reliable Agentic Workflows, coordinate multiple agents and subagents effectively, and integrate these capabilities into practical software development projects. I also want to learn more about automated testing, evaluation, and ways to measure the quality of AI-generated code.
- **What I want to do next:** My next goal is to build more useful products using Agentic Workflows. I want to experiment with MCP servers, reusable Skills, specialized agents, and automated development pipelines to solve real-world problems.
Rather than focusing only on how quickly AI can generate code, I want to focus on building products that are maintainable, reliable, and genuinely useful to people.
- **One tip for the next person:** Don't just ask AI to write code—learn how to guide, verify, and collaborate with it.
Start with a small, clearly defined task. Give AI the right context, check the documentation, review every important change, and test before moving forward. You don't need to master every tool at once; build your workflow step by step and learn from each mistake.
