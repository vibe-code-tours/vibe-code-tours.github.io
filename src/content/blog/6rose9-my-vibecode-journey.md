---
title: "My VibeCode Journey"
github: 6rose9
cohort: 1
date: 2026-12-11
language: en
demo: https://rice-agent.vercel.app/feed
repo: https://github.com/6rose9/rice-agent
tags: [vibecode, journey]
---

## 1. The Beginning

I started my career as a web developer at a startup company, working remotely. My senior teammates were already using AI to finish tasks faster, and I became curious about how coding with AI worked in practice. I began with the free version of GitHub Copilot, but my early experience showed me only a small part of what AI-assisted development could offer.

That curiosity led me to join Vibe Code Tours. I wanted to move beyond simply accepting generated code and learn how to use AI tools, GitHub workflows, and agents effectively as part of real software development.

## 2. Challenges

### Challenge 1 — GitHub login and repository workflows

- **What happened:** My biggest problem was related to GitHub. During the GitHub login status check for a chapter, the check sometimes failed. I could only complete the check later, sometimes by waiting until nighttime.
- **How I debugged it:** I changed internet service providers, turned my VPN on and off, and tried a different laptop. The two devices ran the same Ubuntu OS version, and they showed the same error, so the problem was not limited to one machine.
- **How I moved forward:** I asked for help in the Vibe Code Tours general group. Following their suggestion, I opened the VS Code terminal and completed the GitHub process there. That approach worked. I also learned to use GitHub features including pull requests, issues, and action workflows.
- **What I have not finished yet:** I know that protected GitHub rules can reject a merge, but I have not practiced deliberately creating a rejected merge to understand every rule. I have also not yet tried the task board features in a GitHub project.

### Challenge 2 — Too many AI tools to remember

- **What happened:** The number of concepts and tools was overwhelming. Skills, MCP servers, agents, sub-agents, and plugins each looked useful, but I could not remember all of them or decide when to use them. Downloading and using new tools also made me think carefully about security.
- **How I debugged it:** I searched GitHub repositories and looked at real examples. I avoided tools that did not have a clear relationship to my project or needs.
- **How I moved forward:** I started accepting suggestions from people I knew and trusted. Instead of trying to learn every available tool, I wrote custom skills for my own needs and reused only the tools that matched them.
- **What I have not finished yet:** AI changes quickly. I am not yet consistently keeping up with the newest tools and developments.

## 3. Success

I created **စပါးအောင်သွယ်**, a rice buying and selling community project. Its purpose is to bring rice farmers and other users together with a mobile-friendly digital community.

The project helps users create buying and selling posts, describe rice products, set approximate prices and quantities, select regions and townships, view network suggestions, and manage profile privacy settings. It also represents the goal of replacing scattered phone calls and field searches with a shared platform for product information and communication.

- [Try the live demo](https://rice-agent.vercel.app/feed)
- [View the source code on GitHub](https://github.com/6rose9/rice-agent)

The screenshots below show the main interfaces I built:

### Screenshots

![စပါးအောင်သွယ် home feed](/blog/6rose9/01_home.png)

![Creating a rice buying and selling post](/blog/6rose9/04_create_post.png)

![Network requests and suggestions](/blog/6rose9/05_network.png)

![Account and privacy settings](/blog/6rose9/10_setting.png)

## 4. What I Learned (Toolbox)

### 1) MCP

- **What it does:** MCP provides a standard way for AI tools to connect with external services and context.
- **How I use it:** I use MCP integrations that provide a direct and relevant connection to tools such as GitHub instead of switching between interfaces manually.
- **Why I like it:** It can help an agent complete repository-related actions in context.
- **Limitation:** MCP tools must be chosen carefully, and users should understand the permissions and data access before enabling one.

### 2) Skills

- **What it does:** Skills package instructions for a repeatable task or area of work.
- **How I use it:** I create or select skills that match the project I am working on and follow their instructions during implementation.
- **Why I like it:** A focused skill is easier to remember and safer to use than a large collection of unfamiliar tools.
- **Limitation:** A skill may become outdated or may not cover every framework or edge case.

### 3) Agents and Sub-agents

- **What it does:** Agents perform multi-step tasks, while sub-agents divide work into separate specialized areas.
- **How I use it:** I use an agent for coding tasks that require planning and tool use. I am especially interested in sub-agents for work that can be separated into independent jobs.
- **Why I like it:** They reduce repetitive work and can help organize a complex project.
- **Limitation:** I still do not know how to divide one project into multiple workspaces and run agents on those workspaces at the same time.

## 5. What's Next

- **What I’m learning:** I am learning how to divide a project into separate workspaces and let agents work on them concurrently.
- **What I want to build next:** I want to continue developing my demo project until real users can try it. The next stage is turning the UI, posting flow, network features, and privacy controls into a complete and usable product.
- **My advice for the next cohort:** Before asking AI to work on a task, understand the task yourself. Decide what needs to be built, what it should look like, and how it should work. If the requirement is unclear, the AI will also have difficulty producing a good result.