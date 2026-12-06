---
title: "Wint's Vibe Code Journey"
github: "Wint-Theingi-Aung"
cohort: 1
date: "2026-12-06"
language: "en"
demo: "https://ubuntu-localization.vercel.app/"
repo: "https://github.com/Wint-Theingi-Aung/ubuntu-localization"
tags: [vibecode, journey]
---

## 1. The Beginning

When vibe coding became popular, I wanted to build my own projects, but I was not sure how to work with AI coding tools, plan features, or turn an idea into a working application. I had already started **ubuntu-localization**, a project that helps translate Ubuntu `.po` files into Myanmar languages, but it was still an early beta running locally at `localhost:3000`. I had ideas for improving the interface and adding features but did not know how to approach them. Then I saw a Facebook post by Ko Ko Ye about **Vibe Code Tours Cohort 1**. I joined because I wanted a more practical way to learn how to build software with AI, including Claude Code, MCP, Skills, and Agents.

Finding time was not easy because I had other responsibilities, and the tools kept changing quickly. Before the cohort, my GitHub experience was limited: I knew basic operations but not the wider open-source workflow. During the course, I gradually learned more, and I shared some of it with intern students at my office, such as improving a GitHub profile and forking repositories.

## 2. Challenges

### Challenge 1: Git and the Open-Source Workflow

**What happened?**
Before the course, I mainly used Git for basic tasks like `git add`, `git commit`, and `git push`. I did not really understand how forking, branching, and pull requests fit together when contributing to an open-source project. Those steps made contributing to other people's projects feel harder than it needed to be.

**How did I debug it?**
I asked AI tools to explain the GitHub contribution process step by step. I also read the instructions and examples instead of copying a workflow without understanding it.

**How did I overcome it?**
By practising, I became more comfortable with forking a repository, creating a branch, making changes, and preparing a pull request. I now understand better how developers collaborate on open-source projects.

**What didn't work?**
At first, I kept forgetting the commands and the order of the steps. Reading guides alone was not enough. I needed to practise on real repositories before the workflow started to make sense.

### Challenge 2: README, Markdown, and Project Documentation

**What happened?**
Before this, I usually relied on GitHub's default README structure. I did not know what a useful README should contain or how to organise it with Markdown, and I found it difficult to present a project clearly to someone who had never seen it.

**How did I debug it?**
I first used Claude Code to help polish the README. My mentor then explained what makes documentation useful, including screenshots, an installation guide, usage instructions, a demo link, and an open-source license.

**How did I overcome it?**
I applied what I learned to `ubuntu-localization` and also started using the same approach for my Missing Semester project. I learned to organise documentation with Markdown and to explain how someone can install, use, understand, and contribute to a project.

**What didn't work?**
AI-generated documentation was not always accurate. I still had to check the content, fix formatting problems, and make sure image paths and instructions matched the actual project. Documentation needs human review, even when AI helps write the first draft.

## 3. Success

The main achievement I want to share is **ubuntu-localization**. The project makes it easier to translate Ubuntu `.po` files into Myanmar languages, including Myanmar (my), Shan (shn), Mon (mnw), and S'gaw Karen (ksw). It also preserves important parts of translation strings, such as placeholders and format specifiers, so translated text does not break the software.

- **Demo:** [https://ubuntu-localization.vercel.app/](https://ubuntu-localization.vercel.app/)
- **Repo:** [https://github.com/Wint-Theingi-Aung/ubuntu-localization](https://github.com/Wint-Theingi-Aung/ubuntu-localization)

### Screenshots

![Ubuntu Localization dashboard showing translation progress for Myanmar, Shan, Mon, and S'gaw Karen](/blog/Wint-Theingi-Aung/dashboard-overview.png)

_Progress for all four languages, with Launchpad links._

![Translation upload page with a target language selector and a .po file drop zone](/blog/Wint-Theingi-Aung/translation-upload.png)

_The workflow starts by choosing a language and uploading a `.po` file._

![Ubuntu package browser in Shan, showing package names, priorities, and entry counts](/blog/Wint-Theingi-Aung/template-browser.png)

_The browser lists 550 Ubuntu packages and shows which languages need work._

![Launchpad contributor leaderboard showing translators ranked by karma](/blog/Wint-Theingi-Aung/launchpad-contributors.png)

_Public Launchpad data shows active translators and their karma._

## 4. Toolbox

### 1. MCP (Model Context Protocol)

**What does it do?**
MCP lets AI tools connect with external tools, services, and data sources. Instead of working only with the information in a chat, an AI coding assistant can use connected tools to interact with a development environment.

**How did I use it?**
I configured several MCP servers for Claude Code, including Launchpad Bridge, PostgreSQL, Filesystem, and Chrome DevTools. I also tried Caveman for compressing and retrieving context. For ubuntu-localization, Launchpad Bridge was especially useful for retrieving up-to-date translation data. Filesystem helped Claude Code work with project files, PostgreSQL provided database access, and Chrome DevTools helped me inspect and test the website.

**Why do I like it?**
I like connecting the AI assistant to tools I already use. Retrieving translation data through Launchpad Bridge is more convenient than copying information line by line.

**What are its limitations?**
Setting up MCP servers can take time. Configuration, permissions, and connection errors can be confusing, especially when several servers are involved. I also need to give clear instructions and check what the connected tools actually do.

### 2. Claude Code Skills

**What does it do?**
Skills are reusable instructions and workflows that guide Claude Code through particular tasks, so I do not have to explain the same process every time.

**How did I use it?**
I created custom Skills in the `.claude/skills/` directory for my project. These included `po-description` for explaining translation strings, `po-detect` for identifying possible translation issues, `po-export` for exporting translation data, `po-translate` for guiding translation work, `po-upload` for the upload workflow, and `pr-description` for helping write pull request descriptions.

**Why do I like it?**
I like reusing instructions for regular tasks. It keeps my workflow organised and saves me from writing long prompts repeatedly.

**What are its limitations?**
A Skill is only as useful as its instructions. If they are unclear or incomplete, the result may not be what I expect. I still need to test and review the output instead of assuming it is correct.

### 3. 9Router

**What does it do?**
9Router is an AI model routing platform that lets me connect different AI models through an API endpoint.

**How did I use it?**
I connected 9Router with Claude Code and OpenCode so I could use different models through those coding tools.

**Why do I like it?**
It gives me another option when I reach a usage limit with a model or tool. I can try a different model instead of depending on one service.

**What are its limitations?**
I have only tried a small part of what 9Router offers. Model availability, usage limits, and setup can vary, so I need more experience to know which options work best for my projects.

## 5. Looking Ahead

There is still a lot I want to learn. I am especially interested in Software Quality Assurance and Cybersecurity. I want to become better at testing applications, finding bugs, understanding security weaknesses, and building more reliable and secure software. I also want to contribute more to open-source projects and improve my workflow.

Another project I would like to try is creating a digital font from my own handwriting. I want to learn more about the Myanmar script and typography, and I think it would be a meaningful project.

My advice to anyone starting a similar journey is to stay curious and keep learning. AI tools and software technologies change quickly, so you do not need to understand everything at once. Start with a small project, practise what you learn, ask questions when you get stuck, and share your knowledge with others. Progress comes from continuing to learn and build, one step at a time.
