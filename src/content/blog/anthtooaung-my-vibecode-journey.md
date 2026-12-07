---
title: "My VibeCode Journey"
github: anthtooaung
cohort: 1
date: 2026-12-06
language: en
tags: [vibecode, journey]
---

> DRAFT — replace the prompts below with your own story, add your screenshots, then delete this line before publishing.

## 1. The Beginning

When I started learning Java, I had no idea how to build a project or what people meant by “vibe coding.” Then I joined a senior teammate on a project and tried an AI coding agent called Windsurf for the first time. I’d type a prompt, watch the agent make changes, and click **Approve**. Sometimes the code worked and I still couldn’t explain what I’d just approved. When I hit a usage limit, I’d try to finish the job myself.

I still remember getting assigned the light and dark mode toggle. I typed something like, “I want a light and dark mode toggle, so create a dark theme in CSS.” About half an hour later, Windsurf ran out of tokens, and the toggle still didn’t work. I tried again with another account and got stuck again. In the end, I went through the pages myself, changing the CSS for both themes. I remember the headache, but I also remember thinking, “What else could I build if I learned how to use this thing?” When I found Vibe Code Tours, that question was what made me join.

## 2. Challenges

### Challenge 1 — Why couldn’t we see our GitHub branches?

On my first Java team project, none of us wanted to keep sending ZIP files back and forth in our Telegram group. I set up the repo on the GitHub website, invited my teammates, and created a branch there for each of us. I cloned the repo in IntelliJ and started working. The confusing part came when my teammates cloned it too. They couldn’t see the branches I’d created. I knew the branches were on GitHub, so why weren’t they showing up for my teammates? I searched online, but I couldn’t figure it out at the time.

We set that repo aside. My senior teammate, who was also new to GitHub, put together a test folder, and we tried pushing the files to a fresh repo. We couldn’t get the push to work. Another senior stepped in, copied our project files into a local copy of the repo, and pushed them with GitHub Desktop. With the files finally on GitHub, we started coding.

Later, I ran `git checkout -b my-name` and pushed my branch. When a teammate went to open a pull request, there was `my-name` in the branch list. I remember being amazed. What had I done this time that made it work?

Now I understand how it works. When I created a branch on GitHub, it existed in our shared repo. A normal clone fetched a record of each branch, but only the default branch was checked out and ready to work on. That’s why looking at local branches alone could make the others seem missing. In IntelliJ, my teammates could look under Remote Branches, select their branch, and check it out. Git would then create a local branch linked to the one on GitHub. Later, when I used `git checkout -b my-name`, I started on my own computer. Pushing `my-name` published it on GitHub, so my teammates could select it for a pull request into `main`.

### Challenge 2 — Picking a UI while the hackathon clock was ticking

We were already in the middle of a hackathon when a teammate suggested I try GSD for our UI. I knew it could use our project context to suggest designs, but this was my first time trying it under a deadline. It generated HTML prototypes I could open in a browser. I compared the options, picked one, and sent the HTML file to Claude so I could start building with the design in front of me.

What caught me off guard was how long it took to get to that point. By the time I’d picked a prototype, we’d used a lot of tokens and still had to build the project. We rushed that part, and what we ended up with was messy. I’d use a prototype again because it gave Claude a concrete example of the style I wanted. At another hackathon, though, I’d give myself a cutoff for choosing a design so we’d have time to make it work.

## 3. Success

At Vibe Code Tours, my teammates and I built **Mhat Tan (မှတ်တမ်း)**, a daily journal for Burmese speakers. Say I want to remember an idea on my way home. I can tap record, say it in Burmese, and let the app turn my words into a written note and suggest a category. Later, I can search for a word I remember or look under Ideas and play back the original recording.

When I started learning Java, I didn’t know how to turn an idea into a project. This time, our team made something I can hand to someone and say, “Try recording a thought in Burmese.”

- [Install the Android build](https://expo.dev/accounts/thet-naing/projects/mhat-tan/builds/6932f97e-ac8b-4fb2-98ef-0a07fbccef21)
- [Explore our team’s code on GitHub](https://github.com/vibe-code-tours/team-09-app)

### Screenshots

![Mhat Tan home screen](../../../public/blog/anthtooaung/home-page.jpg)

![Recording a voice entry in Mhat Tan](../../../public/blog/anthtooaung/recording-page.jpg)

![Journal entries on the Notes screen](../../../public/blog/anthtooaung/notes-page.jpg)

![Searching saved journal entries](../../../public/blog/anthtooaung/search-page.jpg)

## 4. What I Learned (Toolbox)

### 1) GitHub MCP

- **What it does:** Connects my coding agent to our GitHub repository. [GitHub MCP documentation](https://github.com/github/github-mcp-server)
- **How I use it:** I can ask which branches are on GitHub or what changed in a pull request.
- **Why I like it:** When a teammate can’t find a branch, I can check whether it reached our shared repo.
- **Limitation:** For changes I haven’t pushed, I still need to check my local repo.

### 2) Context7

- **What it does:** Looks up library documentation and code examples for my agent. [Context7 documentation](https://github.com/upstash/context7)
- **How I use it:** I give the agent my library version and ask for an example of the function I need.
- **Why I like it:** It saves me time searching for an example that fits my project.
- **Limitation:** I still need to run the example to see how it works with my code.

### 3) Playwright

- **What it does:** Automates browser actions and checks what happens on the page. [Playwright documentation](https://playwright.dev/docs/intro)
- **How I use it:** For a feature like my dark mode toggle, I can write a test that clicks the toggle and checks the background color.
- **Why I like it:** After editing the CSS, I can run the same check again.
- **Limitation:** A passing test on the home page only tells me about that page. I have to include the other pages to catch theme issues there.

## 5. What's Next

- **What I’m learning:** I’m starting with the basics of Python. From there, I want to understand how a machine learning model learns from examples and how I can tell whether it’s learned what I intended.
- **What I want to build next:** I’d like to train a small model for an idea of my own. I’m curious about using AI to help train AI. For my first project, that could mean asking a coding agent to help me write the Python training code, then testing the model myself and seeing what I can improve.
- **My advice for the next cohort:** Whatever you’re learning, you’ll probably come across AI along the way. If you’re still figuring out how to use it, that’s a good time to join. I started out just clicking **Approve**. Pick one idea you care about and try building a small piece of it. Even a little experience with agents, skills, and MCP can help you turn that idea into something you can actually use.
