---
title: "Building Job Your Love: From a Messy Spreadsheet to a Live App"
github: saiwaiyanphyo
cohort: 1
date: 2026-12-12
language: en
demo: https://job-your-love.megiapps.workers.dev/
repo: https://github.com/saiwaiyanphyo/job-your-love
tags: [vibecode, journey, claude-code, cloudflare, security]
---

I joined Vibe Code Tour Cohort 1 as a fresh graduate in Data Engineering from
Thammasat University. My comfort zone was data: cleaning it, analysing it,
training ML models on it. Web apps were a different world. I had never shipped
a full-stack app with sign-in, a database and a live URL that other people
could actually use.

The project I ended up building came from my own problem. I was a job seeker
sending out a lot of applications, and I kept losing track of who I had
applied to, what stage each one was at, and which companies had gone quiet.
My spreadsheet was getting messier every week. So I decided to build the tool
I wanted: **Job Your Love**, a private, spreadsheet-style job application
tracker.

## 1. The start

Job Your Love started on 17 June as a Next.js app with Supabase for sign-in
and data, deployed on Cloudflare Workers. In the first few days I matched the
landing page to a design I made in Pencil, swapped emojis for proper icons,
and renamed the project a couple of times before the name stuck.

![Job Your Love landing page with the value proposition and feature highlights](/blog/saiwaiyanphyo/job-your-love-landing.png)

What surprised me most was how fast the first version came together. The
hard part was not writing code. It was deciding what the app should do,
checking what the AI produced, and keeping each user's data private.

## 2. Struggles

### Struggle 1: The AI model was "overloaded"

In July I added my favourite feature: paste the confirmation email you got
after applying, and the app uses AI (Google Gemini) to pull out the company,
role, date, contact person and notes. You check the details and save.

- **What happened:** It worked in testing, but in real use it sometimes failed
  with a 503 error saying the model was overloaded. To the user it just looked
  like the app was broken.
- **How I debugged it:** I logged the status code and response body from the
  AI provider instead of only showing a generic error. That showed the
  failures were temporary 429 and 5xx responses, not bugs in my code.
- **How I got past it:** I added automatic retries with short waits (1 second,
  then 2.5 seconds) for those status codes, and a clear message ("The AI
  service is busy right now, please try again in a minute") if it still fails.
- **What didn't work:** Simply trying again by hand. A failure the user has to
  understand is still a bad experience.

### Struggle 2: A security bug I thought was fixed

During Chapter 5 I set up a `code-reviewer` agent, and in my slides I wrote
that it caught an open redirect in the login flow. I felt good about that.

- **What happened:** In Chapter 6 we did a security audit before deploying.
  The audit showed that `/login?redirect=https://evil.com` would still sign
  the user in and then send them to another website. The auth callbacks had
  the same problem with their `next` parameter. This is a classic phishing
  trick.
- **How I debugged it:** I traced where the redirect value came from. It came
  straight from the URL and was passed to `redirect()` without any check, in
  three different places.
- **How I got past it:** I added one small helper, `safeRedirectPath()`, that
  only accepts paths on my own site (starting with a single `/`) and falls
  back to `/dashboard` for anything else. All three places use it now. I
  tested it with inputs like `https://evil.com`, `//evil.com` and `@evil.com`.
- **What didn't work:** Trusting my own slides. Finding a bug is not the same
  as fixing it, and the fix needs to be checked.

## 3. What I built

- **Demo:** [job-your-love.megiapps.workers.dev](https://job-your-love.megiapps.workers.dev/)
- **Repo:** [github.com/saiwaiyanphyo/job-your-love](https://github.com/saiwaiyanphyo/job-your-love)

![Job Your Love dashboard with stat cards and the applications table](/blog/saiwaiyanphyo/job-your-love-dashboard.png)

Job Your Love works like a spreadsheet you can't break. Each row is one
application. The dashboard shows total applications, interviews, offers and
rejections, plus your response rate. You can change a status from the table,
filter to just interviews or offers, and open any application to see its
details, contact and follow-up date. New users choose a template (Job Search,
Internship or Custom) when they first sign in.

Later I added the AI email import, a mini CV builder with PDF export, and a
mobile layout with a bottom tab bar. In September I moved the app data from
Supabase to Cloudflare D1, while Supabase still handles sign-in. That move
taught me something important: D1 has no Row Level Security, so every query
in the app must filter by the signed-in user's id. I wrote that rule into the
README so I don't forget it.

![Account settings page with password change and tracker switching](/blog/saiwaiyanphyo/job-your-love-profile.png)

In Chapter 6 I polished it for real users: a loading screen while dashboard
pages fetch data, a friendly error page instead of a crash, privacy-friendly
Cloudflare analytics, patched dependencies, and a GitHub Action that runs
`npm audit` on every push.

## 4. My toolbox

### 1) The code-reviewer agent

- **What it does:** A Claude Code subagent that reviews my changes for
  security, correctness and Cloudflare compatibility, and groups findings as
  must fix, should fix and nice to have.
- **How I use it:** After I edit a feature, a server action or the auth flow.
- **Why I like it:** It reads the code with fresh eyes and points at things I
  stopped noticing.
- **Weakness:** It only finds problems. I still have to fix them and check the
  fix, which is exactly what I learned from Struggle 2.

### 2) The supabase-rls-check skill

- **What it does:** A skill that checks every user-owned table has Row Level
  Security turned on and policies scoped to the owner.
- **How I use it:** Whenever the schema, the policies or a user-data query
  changes.
- **Why I like it:** Privacy was the whole point of the app, and this turned
  "I think it's private" into a checklist.
- **Weakness:** After moving data to D1 it no longer applies, because D1 has
  no RLS. Tools have to change when the architecture changes.

### 3) Gemini through an OpenAI-compatible endpoint

- **What it does:** Powers the AI email import.
- **How I use it:** The app calls Gemini's OpenAI-compatible endpoint, so the
  same code also works with other providers by changing two settings.
- **Why I like it:** It has a free tier, which matters for a student project.
- **Weakness:** It sometimes returns "overloaded" errors, so the app needs
  retries and good error messages. User input sent to an AI is also a prompt
  injection risk, so I validate every field the model returns and the user
  reviews everything before saving.

## 5. What's next

- **What I still don't know:** How to properly test security fixes
  automatically, instead of trying attack inputs by hand.
- **What I want to build next:** My user interview showed that people want
  to see follow-ups and next steps right on the dashboard, without opening
  each application. That's the next feature.
- **One tip for the next cohort:** Talk to one real user early. A 15-minute
  walkthrough told me more about what to build next than any amount of
  polishing on my own.
