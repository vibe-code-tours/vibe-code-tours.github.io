---
title: "My VibeCode Journey: Teaching an AI to Read Myanmar's Paper Bills"
github: youuu199
cohort: 1
date: 2026-12-11
language: en
demo: https://phyat-paing.vercel.app/
repo: https://github.com/youuu199/phyat-paing
tags: [vibecode, claude-code, mcp, debugging, journey]
---

## 1. The start

Before VibeCode I was a web developer who mostly wrote Laravel and React code the way I always had: open the editor, think about the feature, type it out, run it, fix what broke. AI had already crept into my workflow as a completion tool, but it was a parrot sitting on my shoulder, not a teammate. I joined the tour because I wanted to know what changes when you stop asking AI for line completions and start giving it ownership of a whole problem.

I also joined because I had a real annoyance to solve. Every month my family collects paper bills: electricity from YESB, water from YCDC, internet, phone top-ups, shopping receipts. They pile up in a drawer, somebody types the numbers into a spreadsheet, and half the numbers are wrong by the time anyone looks at them. Almost every bill management app I could find assumes English input. Myanmar utility bills are printed in Burmese script. That gap was my first project.

## 2. Challenges

### Challenge 1: The second upload always timed out

- **What happened:** My app had a five-stage upload pipeline: Multer receives the image, Cloudinary stores it, Tesseract.js reads the text, Cohere classifies it, MongoDB saves the result. The first bill uploaded fine. The second one hung forever and the request eventually timed out.
- **How I debugged:** I stopped guessing and split the pipeline. I ran each stage alone with a saved sample image, so I could see exactly where the stall started rather than staring at a full stack trace.
- **How I solved it:** Tesseract.js was running a single worker that never got recycled between requests. I used the `ai-ocr-specialist` subagent I had written for exactly this kind of problem, and it proposed a three-worker scheduler pool with proper termination. Uploads became consistent after that.
- **What did not work:** Adding timeouts and retry loops around the broken scheduler. That only hid the problem and made the second failure harder to see.

### Challenge 2: Cloudinary crashed on Buffer uploads

- **What happened:** In production the upload route threw an opaque error only when the image came from a phone camera, which produces larger files.
- **How I debugged:** I dispatched the `mern-reviewer` subagent for an adversarial review of the upload path before I touched anything. It flagged the exact line: I was calling Cloudinary's `upload()` with a Buffer, which is the wrong entry point for streamed binary data.
- **How I solved it:** Switched to `upload_stream()` and handed the request stream through instead of buffering the whole image in memory. The crash disappeared and memory usage dropped on large photos.
- **What did not work:** Reading the Cloudinary docs by hand first. The API has several near-identical methods and I had already picked the wrong one twice. Fetching the current docs through Context7 MCP before writing the code avoided the third attempt.

### Challenge 3: Burmese OCR read amounts wrong

- **What happened:** Tesseract extracted Burmese text reasonably well, but the numbers on Myanmar bills use a mix of Burmese digits and Latin digits, often printed at an angle. The amount field came back wrong often enough that the dashboard totals were not trustworthy.
- **How I debugged:** I stored the raw OCR text for every bill and built a standalone skill that re-ran only the classification step against stored text. That let me test prompt changes against dozens of real bills in seconds instead of re-uploading photos.
- **How I solved it:** I gave Cohere the raw text plus a strict structured output schema, and told it explicitly that the amount may appear in either digit system and must be normalized. I also kept the raw text in the database, so a wrong classification can be corrected later without re-scanning the paper.
- **What did not work:** Asking the model for "the total amount" in a free-form prompt. It happily invented plausible numbers. Constrained output plus stored raw text made the failure visible and fixable.

## 3. What I built

**Phyat Paing (ဖြတ်ပိုင်း)** is an AI-powered bill organizer for Myanmar households. Snap a photo of any bill, and the app extracts the data, converts the currency to MMK at live exchange rates, and files it into a filterable dashboard with spending analytics and budget alerts.

- **Demo:** https://phyat-paing.vercel.app/
- **Repo:** https://github.com/youuu199/phyat-paing
- **Stack:** React 19 + TypeScript on the frontend, Express 5 and MongoDB Atlas on the backend, Tesseract.js for offline OCR, Cohere Command A for classification, Cloudinary for image storage.

The pipeline is simple by design: upload, OCR in Burmese and English, classify into Electricity, Water, Internet, Phone, Shopping or Other, store with the original currency, then display everything in the currency you prefer. Because OCR runs offline through Tesseract.js, there is no per-scan cost and no API key needed for reading the text.

![Login page with JWT authentication](/blog/youuu199/login.png)

![Dashboard with metric cards, budget alerts and the current month total](/blog/youuu199/dashboard.png)

![Bills page with month navigation and category filters](/blog/youuu199/bills.png)

![Upload page with drag and drop and background processing](/blog/youuu199/upload.png)

![Analytics with period filters, donut and line charts](/blog/youuu199/analytics.png)

What I care about most is that the app is honest about its limits. Every bill keeps its raw OCR text, so a wrong reading can be corrected instead of silently trusted. Bills can be marked paid or unpaid, given due dates, and set up as recurring so monthly utilities create themselves.

## 4. Toolbox

### 1) Claude Code subagents

- **What it does:** Four specialist agents live in `.claude/agents/`: `mern-reviewer` for adversarial code review, `pipeline-debugger` for isolating failures across the five-stage upload path, `ai-ocr-specialist` for OCR and structured extraction, and `backend-db-specialist` for Mongoose queries.
- **How I use it:** Before each commit I ask for a review, and when something breaks I hand the failing stage to the matching agent instead of pasting the whole repo into the chat.
- **Why I like it:** The reviewer only reports high-confidence, verifiable problems, so the signal is real. It caught the Cloudinary Buffer bug and a missing `userId` filter that would have leaked data between accounts.
- **Weakness:** An agent that only knows my project's conventions can also repeat my mistakes back to me, so I still read the diff myself.

### 2) Context7 MCP

- **What it does:** Pulls current library documentation into the conversation before code is written.
- **How I use it:** I ask for the docs for Express 5, Mongoose, Cohere's structured output or Tesseract's scheduler API right before I integrate them.
- **Why I like it:** Version drift is the silent killer in a MERN stack. The docs matched the installed versions, so I stopped copying solutions written for libraries two majors old.
- **Weakness:** It adds a step to every integration, and for a tiny utility function it is faster to just read the types.

### 3) Custom skills: code-review and test-pipeline

- **What it does:** `code-review` runs thirteen grep-based anti-pattern checks tuned to this stack, including deprecated Mongoose options, the wrong Cloudinary method, single-worker Tesseract setup and missing ownership filters. `test-pipeline` verifies each stage of the upload pipeline in isolation and then end to end.
- **How I use it:** `/bill-organizer:code-review` after any change to the backend, and `test-pipeline` before every deploy.
- **Why I like it:** It turns "looks good to me" into a repeatable checklist that runs in seconds and never gets tired.
- **Weakness:** The rules only catch what I have already been burned by, so the list has to be extended every time a new class of bug shows up.

### 4) Playwright for screenshots

- **What it does:** Captures 1280x800 screenshots of every page after login, which I used for both the README and the presentation slides.
- **How I use it:** Log in through an API cookie, walk the routes, and save the images. Reviewers then comment on real screens instead of my description of them.
- **Why I like it:** It found two visual bugs immediately: chart labels that were unreadable in dark mode, and a missing drag-and-drop hint on the upload page.
- **Weakness:** It needs a seeded database, so I keep a small script that loads demo bills before every capture run.

## 5. What's next

- **Still learning:** how to keep an AI agent productive across a long project without letting it quietly rewrite decisions we made weeks earlier.
- **Next up:** due-date notifications, a CSV and PDF export that matches how people actually file paper bills, and a mobile-sized layout.
- **One tip for whoever reads this next:** write the skill or agent for the bug you just fixed, while the fix is still fresh. The thirteen rules in my review skill exist because I lost hours to each of them once.
