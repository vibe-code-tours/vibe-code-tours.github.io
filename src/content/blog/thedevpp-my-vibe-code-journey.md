---
title: "My VibeCode Journey: From WinForms to AI-Paired Coding"
github: TheDevPP
cohort: 1
date: 2026-12-11
language: en
demo:
repo:
tags: [vibecode, journey]
---

## 1. The start

I am a C#/.NET developer from Yangon, mostly building desktop, hospital, blood bank and clinic systems. I joined VibeCode because I believe agentic AI coding is now a must-have skill for software engineers. I also wanted experience working in a team.

## 2. Challenges

### Challenge 1: My course key stopped working

- **What happened:** I came back after a long break and the course proxy rejected my key with a 401.
- **How I debugged:** I followed my friend's suggestion to run 9Router locally and read each error: 401, 404, 502, then 400.
- **How I solved it:** I allowed a localhost address in the setup script, installed the missing wreq-js package, and pointed model combos to a Kiro model.
- **What did not work:** The OpenCode free models I tried all returned "Model is unavailable".

### Challenge 2: Setting up Ubuntu and bash on Windows

- **What happened:** It was my first time using a Linux command line.
- **How I debugged:** I read the error messages and asked AI what each one meant.
- **How I solved it:** I asked AI and learned the Linux commands step by step.
- **What did not work:** Nothing major. It worked once I got used to the commands.

### Challenge 3: Network settings for Claude Code in WSL

- **What happened:** The Linux terminal did not pick up the network connection settings I had on Windows.
- **How I debugged:** I compared what worked on Windows with what failed in Linux.
- **How I solved it:** I set up the local proxy settings for the Linux side.
- **What did not work:** Expecting Linux to use the Windows settings automatically.

## 3. What I built

### Health education quiz platform

A health education quiz platform for Myanmar youth, built with Node.js, SQLite, Cloudflare R2 and the Claude API. It is designed to generate questions from medical reference handbooks, and to have a volunteer doctor review and approve them before they go live, because health information needs a human check. I may also explore free or open-source models for question generation.

Three question types keep learning engaging: multiple choice, true/false myth-busting and real-life scenarios. I will announce the public soft launch on GitHub.
## Screenshots

### Category Selection Screen
![Category selection screen]()

### Team 10: Yoe Yar Zay

I was a builder on Yoe Yar Zay, a web directory built with Next.js 15 and Supabase. Myanmar's local eco-friendly brands each get their own storefront, so international buyers can discover and shop from them directly. Many small businesses sell mainly through Facebook and TikTok. That works locally, but international buyers often expect a website, not a social feed.

I worked from the idea to the system flow, did UI/UX testing, presented for the team and recorded the video. I learned that a clear user flow makes both building and presenting much easier.

## 4. Toolbox

### 1) Claude Code

- **What it does:** An AI coding agent in the Linux terminal.
- **How I use it:** To write code, understand errors and make changes step by step.
- **Why I like it:** It gave me the best coding reasoning among the tools and models I tried, including OpenCode.
- **Weakness:** It needs a working key or subscription, and I still have to check its output.

### 2) 9Router

- **What it does:** A local proxy that connects coding tools to different AI providers.
- **How I use it:** To keep working when my course key was rejected.
- **Why I like it:** Model combos let me keep the same model names in my setup.
- **Weakness:** Free models can be unavailable, and setup took several rounds of debugging.

### 3) GitHub CLI

- **What it does:** Manages issues and pull requests from the terminal.
- **How I use it:** To file feedback issues on other teams' demos.
- **Why I like it:** I can do GitHub tasks without leaving the terminal.
- **Weakness:** I need to remember the commands and set the right permissions.

## 5. What's next

- **Still learning:** CI/CD.
- **Want to build next:** I have not decided yet.
- **One tip for the next cohort:** Read the error message and the check script before guessing. Whatever your skill level, you will certainly gain something.
