---
title: "Building with AI: My VibeCode Journey"
github: winpapathu1994
cohort: 1
date: 2026-12-09
language: en
demo: https://meet-tab.vercel.app/
repo: https://github.com/winpapathu1994/meet-tab
tags: [vibecode, journey]
---

## 1. Where I Started

I've spent over a decade building web applications and APIs, and for most of that time I wrote every line myself. When AI coding tools started to look genuinely useful, I wanted to know whether they could change how I work as a solo developer, not just speed up small tasks.

That's why I joined VibeCode Cohort 1. My goal was to explore how AI could help me build real-world applications from start to finish. During the cohort, I worked on two projects: MeetTab, my personal project, and QR Dine, a team-based restaurant QR ordering system.

## 2. Challenges
### Challenge 1: AI Output That Didn't Match My Vision

- **What happened:** The first result rarely matched the UI or behavior I had in mind. Designs were off, features worked differently than expected, and some generated code had errors that broke the app.

- **How I debugged:** I read the error messages, checked the browser console and dev tools, and traced the problem to its source. When I couldn't find it, I gave the AI the error log and the relevant code and asked for the root cause.

- **How I got past it:** I wrote more precise prompts and built one feature at a time instead of asking for everything at once.

- **What didn't work:** Getting what I wanted from a single prompt. Fixing one bug often created another somewhere else.

### Challenge 2: Code I Didn't Fully Understand

- **What happened:** The AI wrote code quickly, but I often couldn't follow how components connected or how data flowed. New features sometimes conflicted with existing code in ways I didn't expect.

- **How I debugged:** I asked the AI to walk me through the structure and explain what each part is responsible for. For errors, I used the browser console, the Network tab, and terminal output.

- **How I got past it:** I made sure I understood how a feature should work before asking for it, and I explained the project structure and conventions to the AI up front. After it wrote the code, I reviewed and tested it myself.

- **What didn't work:** Reading the code at first was not the same as understanding it. Code I didn't truly understand became much harder to maintain, and a feature that worked alone could still break something else.

## 3. Achievements

During VibeCode I built two projects: **MeetTab**, a personal project from my own idea, and **QR Dine**, a restaurant QR ordering system built with a team.

Using AI as a development partner, I took both from concept to a working application, covering UI, features, and end-to-end behavior. This was a real shift from my past workflow of writing every line myself. Now I combine my own decisions with AI-assisted prompt writing, code review, and debugging.

### Personal Project: MeetTab
- **Demo:** https://meet-tab.vercel.app/
- **Repo:** https://github.com/winpapathu1994/meet-tab
- **Screenshots:**
  - ![MeetTab - Login Page](/blog/winpapathu1994/01.png)
  - ![MeetTab - Home](/blog/winpapathu1994/02.png)
  - ![MeetTab - Meeting Setup](/blog/winpapathu1994/03.png)
  - ![MeetTab - Live Meeting Timer](/blog/winpapathu1994/04.png)
  - ![MeetTab - Role Management](/blog/winpapathu1994/05.png)
  - ![MeetTab - Preset Sessions](/blog/winpapathu1994/06.png)
  - ![MeetTab - Session History](/blog/winpapathu1994/07.png)

### Team Project: QR Dine — Restaurant QR Order System
- **Demo:** https://qrdine-demo.vercel.app/
- **Repo:** https://github.com/vibe-code-tours/team-06-app
- **Screenshots:**
  - ![QR Dine - Customer Ordering](/blog/winpapathu1994/CustomerOrder1.png)
  - ![QR Dine - Owner Dashboard](/blog/winpapathu1994/Owner1.png)
  - ![QR Dine - Cashier Dashboard](/blog/winpapathu1994/Cashier.png)
  - ![QR Dine - Manager Dashboard](/blog/winpapathu1994/Manager.png)
  - ![QR Dine - Staff Dashboard](/blog/winpapathu1994/Staff.png)
  - ![QR Dine - Super Admin Dashboard](/blog/winpapathu1994/SuperAdmin.png)

## 4. What I Learned (Toolbox)

### 1) Plan Before Code

- **What it does:** I ask the AI to write a plan before it writes any code. It lists the steps, the files it will touch, and any questions or assumptions it has. I read and correct the plan first, then tell it to start coding.

- **How I used it:** When building MeetTab, I asked the AI to create an implementation plan before developing new features. It outlined the required database changes, UI components, and implementation steps. I reviewed the plan and corrected any assumptions before allowing it to write code.

- **Why I like it:** Mistakes get caught while they are still cheap to fix. Fixing a wrong plan takes a minute, but undoing a wrong implementation across many files takes much longer. It also stops the AI from guessing when my request is unclear.

- **Downside:** It adds one extra round-trip, which feels unnecessary for small changes. A plan that looks convincing can still be wrong, so I still have to read it carefully and not just approve it.

### 2) Review Prompt

- **What it does:** After the AI writes code, I ask it to review that code critically. I tell it what to look for: bugs, edge cases, security problems, and places where the code doesn't match the spec. Then I decide which of its points to apply.

- **How I used it:** [e.g. After building the ordering flow, I asked the AI to review it for security issues and missing error handling, and it found places where input wasn't validated.]

- **Why I like it:** As a solo developer I have no teammate to review my code, so this works as a second pair of eyes. It often catches things I missed, especially edge cases and missing checks.

- **Downside:** The AI can miss real problems, and it can also flag things that aren't problems. A review from the AI does not replace testing or my own reading. It also tends to agree with code it wrote itself, so asking it to be strict and specific helps.

### 3) Feature-Spec Prompt (Requirements → UI → Functionality → Expected Result)

- **What it does:** I describe each feature to the AI in four parts: what is needed (requirements), how it should look (UI), how it should behave (functionality), and what the finished result should be (expected result). The AI builds from that description instead of guessing.

- **How I used it:** When building MeetTab, I wrote a prompt like this for each feature before asking for any code.

- **Why I like it:** The AI understands my direction much better, so the first result is closer to what I wanted. Development became faster and more predictable.

- **Downside:** The result is only as good as the prompt. If any of the four parts is vague, the output drifts, and I sometimes had to rewrite the prompt several times. It also takes extra time to write for small features.

## 5. What's Next

- **What I don't know yet:** Although I can now build applications with AI tools, I still need to go much deeper into AI agents, MCP integrations, automation, and AI workflows. I especially want to learn how to rigorously evaluate the quality, security, and performance of AI-generated code.

- **What I want to do next:** My goal is to build projects end-to-end — from concept to production-ready applications — independently, using AI tools as a core part of my workflow.

- **One piece of advice for the next cohort:** Don't ask the AI to build an entire feature in one go. Break it down into no more than three tasks and commit in small increments. When something breaks, you'll know exactly where to look — and rolling back is painless.

## 6. Thank You

I would like to express my sincere gratitude to Ko Ko Ye for guiding Cohort 1 throughout this journey. Thank you for patiently sharing your knowledge, providing clear guidance, and helping us learn practical skills that we can apply to real-world projects. I truly appreciate your time, support, and dedication.

I would also like to thank all my Team 06 teammates for their great teamwork, support, and collaboration. It was a wonderful learning experience with all of you!

---