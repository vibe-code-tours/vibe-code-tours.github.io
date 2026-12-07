---
title: "Diving into Agentic Workflow, VibeCode Journey"
github: SiThuTun-mdy
cohort: 1  
date: 2026-12-08
language: en # my / en
demo: https://dr-note-demo.vercel.app/ # optional https:// link
repo: https://github.com/SiThuTun-mdy/Dr-Note # optional https:// link
tags: [vibecode, journey]
---

## 1. The Beginning

I'm an experienced software engineer who has recently started using Claude Code day to day, but until now I've mostly used it by feel, without really understanding the workflow behind it. To close that gap, I've been learning how MCP, Hooks and Skills fit together, along with the way Claude and OpenAI structure their projects. My goal in joining the vibecode tour is to turn that scattered knowledge into a repeatable, disciplined workflow, so I can use AI as a real engineering partner rather than a code generator. I want to learn practical patterns from other participants, share what I've learned, and build maintainable, production-quality software faster, without giving up the coding standards and best practices I already hold myself to.

## 2. Challenges

### Challenge 1: AI Hallucination on implementaion against skill

**What happened?**
Claude kept giving me the same wrong implementation, even though I had a skill that defined the correct approach and coding standards. It sounded confident each time, but it reused a pattern that did not match the skill, so retrying the same prompt only produced the same mistake.

**How did I debug it?**
I compared the generated code line by line against the skill's instructions to see exactly where it deviated. I also checked whether the skill was actually being loaded, and whether its description and wording were clear enough to trigger and guide the right behavior.

**How did I overcome it?**
I made the skill more explicit by adding a concrete correct example and a "do not do this" example, and I started a fresh session so the earlier wrong answer was no longer in the context. I then verified the result with a compile check and unit tests rather than trusting the explanation.

**What didn't work?**
Repeating or rephrasing the same prompt, or telling Claude "that's wrong, try again" inside the same long conversation, only reinforced the wrong pattern. Simply trusting that having a skill installed would guarantee compliance also failed, because the instructions are guidance and not enforcement.

## 3. Success

I really please accomplishing the projects which are not only demo project but also potential product with user feedback and requirements especially in group project.

### Personal Project: FastOrder

**FastOrder** This is one of the idea I always wanted to do something can be used in sale, especially fast food truck and small restaurant.Focus on the workflow from ordering, cash counter, kitchen and user notification upon ready.

- **Demo:** [FastOrder](https://fast-order-demo.vercel.app/)
- **Repo:** [Fast-Order](https://github.com/SiThuTun-mdy/fast-order)

### Group Project: Dr-Note (EHR System)

As a team in Vibe Code Tours Cohort 1, we built **Dr-Note**, an Electronic Health Record (EHR) system designed for small clinics and healthcare organizations to manage patient records, diagnoses, and prescriptions using **TypeScript**, **Next.js**, **Supabase**, **PostgreSQL**, and **Python**.

- **Demo:** [DrNote](https://dr-note-demo.vercel.app/)
- **Repo:** [https://github.com/SiThuTun-mdy/Dr-Note](https://github.com/SiThuTun-mdy/Dr-Note)

My main contributions in the group project included:

- **Seed Idea and Manage Project** : Contribute Project Idea and workflow
- **Project Requirement Document** : Prepare and finalize the proect requirement document [PRD](https://docs.google.com/document/d/1FFMIfWwlplkCpUT-A2eDr_u2oopsfBW2HIAe2mjMYMc/edit?pli=1&tab=t.0#heading=h.jgubdjc8el47)
- **Design DB** : Design DB [ER](https://docs.google.com/document/d/1FFMIfWwlplkCpUT-A2eDr_u2oopsfBW2HIAe2mjMYMc/edit?pli=1&tab=t.nytwsdwhtq7g)
- **User Registration** : Developed user registration and Password Management.

### Screenshots

![DrNote Home](/blog/SiThuTun/01-home.png)

![DrNote Dashboard](/blog/SiThuTun/02-dashboard.png)

## 4. Toolbox

### 1. Prompt technique

**What does it do?**
Prompt techniques are structured ways of writing instructions, such as giving examples, asking for step-by-step reasoning, and setting a role with constraints, so the model produces more accurate and consistent output.

**How did I use it?**
I gave Claude sample code in my project's style, asked it to analyze the root cause before proposing a fix, and stated the Java version, framework and coding conventions up front.

**Why do I like it?**
It costs nothing to set up and quickly improves quality, because clear context and examples cut down on guesswork and rework.

**What are its limitations?**
Results can still vary between runs, long prompts use up context, and a technique that works for one task or model may need tuning for another, so the output still has to be reviewed.

### 2. Skill

**What does it do?**
Skills are reusable folders of instructions (a `SKILL.md` plus optional scripts and references) that Claude loads on demand when a task matches, so it follows your team's way of doing a specific job.

**How did I use it?**
I packaged repeatable Java tasks, such as code review checklists, unit test conventions and commit message formats, into skills so Claude applies the same standards every time instead of me re-explaining them in each prompt.

**Why do I like it?**
They keep the context window lean because only the relevant skill is loaded when needed, and they are easy to version, share and reuse across projects and teammates.

**What are its limitations?**
A vague skill description may not trigger at the right moment, and the instructions are guidance rather than a guarantee, so Claude can still drift from them and the output needs to be checked.

### 3. MCP

**What does it do?**
MCP (Model Context Protocol) is an open standard that lets AI tools like Claude connect to external services, databases, filesystems and developer tools through a common interface, instead of relying on copy-pasted context.

**How did I use it?**
I connected MCP servers to give Claude direct access to project files and external systems, so it could read real context and take actions during development and debugging without me manually copying information into the chat.

**Why do I like it?**
It is modular and standardized, so I can plug in a new tool once and reuse it across different AI clients without writing custom integration code each time.

## 5. Looking Ahead

I want to learn how to coordinate multiple AI agents, each with a clear role, so they can split up complex tasks and work together reliably. I also want to apply guardrails such as permission limits, validation checks and human review, so that automated work stays safe and predictable in my daily practice.

I want to team up with other participants to build a project that solves a real problem rather than just a demo. Working with the community will let me share what I've learned, get feedback on my approach, and learn practical patterns from others.

I plan to start small, learn one concept properly, and apply it before moving on to the next. This steady pace will help me build a solid understanding of the workflow instead of just copying what works.

## Publish မတိုင်ခင် Checklist

- [ ] Secret / token / key မပါဘူး (screenshot ထဲမှာပါ စစ်ပြီး)
- [ ] တခြားသူရဲ့ နာမည်/ပုံ အတွက် ခွင့်ပြုချက် ရှိတယ်
- [ ] Link တွေ အားလုံး အလုပ်လုပ်တယ်
- [ ] Demo / repo / screenshot ထည့်ထားတယ်
- [ ] အနည်းဆုံး တစ်ယောက်က ဖတ်ပြီး comment ပေးပြီးပြီ
- [ ] AI ရေးတဲ့ အပိုင်းတွေကို ကိုယ့်စကားနဲ့ ပြန်ပြင်ပြီးပြီ
