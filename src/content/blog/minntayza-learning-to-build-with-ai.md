---
title: "From Not Knowing APIs to Building Paperwise and Mhat Tan"
github: minntayza
cohort: 1
date: 2026-12-07
language: en
tags: [claude-code, mcp, supabase, react-native]
---

When I joined Vibe Code Tours, I wanted to build useful applications, but there was a gap between having an idea and making all the pieces work together. I could imagine what a study app should do. I was less sure how a web app would talk to an API, how uploaded files would reach an AI service, or where authentication belonged in that flow. My journey through two projects, Paperwise and Mhat Tan, gave me a much clearer answer: build one connection at a time, test it, and keep learning when the first attempt fails.

## Starting with Paperwise

Paperwise is an AI study application that I built as a solo project. The idea was to help students work with a PDF after uploading it. Instead of stopping at file storage, I wanted the app to turn the document into material a student could use: summaries, flashcards, quizzes, and progress tracking.

That sounds like one feature when I describe it in a sentence. In practice, it meant bringing several different parts together. The interface had to accept a PDF. The file needed a place to live. The app needed to request document processing and then present the result in a useful way. Progress tracking added another layer because the experience should continue after the first summary appeared.

I used JavaScript and Supabase for Paperwise. Supabase Storage handled the uploaded files, and authenticated Edge Functions connected the application to Claude and Gemini for document processing. The project pushed me beyond writing an interface. I had to understand the path from a user action in the browser to a request on the server side and back to the screen.

## The hard part: connecting the pieces

Before this project, API integration felt like a black box. I knew that applications could call services, but I did not yet have a practical mental model for the entire request. Building Paperwise forced me to ask concrete questions. What information does the app send? Which part of the system should make the AI request? How does the response return to the person using the app? What happens when a PDF is uploaded but processing has not finished yet?

The biggest lesson was that getting an AI response is only one part of the work. The experience around it matters just as much. A student needs to know what happened to their file and be able to use the summary, flashcards, or quiz afterward. Thinking through that full path helped me understand integration more deeply than following an isolated API example would have.

Claude Code helped me work through unfamiliar parts of the build. I also explored MCPs and skills from the MCP marketplace. At first, there were many tools and I did not always know which one fit the problem in front of me. Over time, I became more comfortable using them to inspect a problem, get relevant context, and move forward. They were most useful when I treated their output as something to check against the behavior of my own app.

I still had to make the decisions: what feature mattered, what the user should see, and whether a change actually solved the problem. The tools made it easier to learn while building, especially when I reached an area I had not worked with before.

## Building Mhat Tan with a team

My second project, Mhat Tan, was different in both the product and the way we worked. Mhat Tan is a Burmese voice journal built by a three-person team. We used React Native and TypeScript, with a local-first approach and SQLite for on-device data. The app also uses AI categorization to help organize journal entries.

My work included integrating ElevenLabs speech-to-text, designing the app UI, and implementing the weekly summary feature. Voice input makes a journal feel easier to use: someone can speak instead of stopping to type every thought. The weekly summary then gives those entries another purpose by helping the user look back over what they recorded.

Working on Mhat Tan taught me a different kind of integration. Paperwise was about connecting a web app, storage, and document processing. Mhat Tan involved mobile UI, audio transcription, local data, and features built by multiple people. I had to think about how my work fit with the team's work, not only whether my own part ran in isolation.

The local-first design was also a useful change in perspective. Data stored on a device affects how you think about the app's flow. A feature such as a weekly summary depends on entries being available and organized consistently. Building it made me pay more attention to the data behind a screen, rather than only the screen itself.

## What changed for me

These projects changed how I approach an unfamiliar technical task. I no longer see “connect the app to an API” as one huge step. I can break it down: identify the action that starts the request, decide where the request belongs, check the data going in and out, and then verify that the user sees a result they can understand. When something does not work, I have a clearer place to start looking.

I also learned to use Claude Code, MCPs, and skills more deliberately. Early on, I was learning what the tools could do. Now I can use them more proficiently, while keeping the project requirements and the actual behavior of the app in view. The improvement I value most is not a single prompt or tool. It is being able to take a feature that once felt out of reach and work through it step by step.

Paperwise gave me the confidence to build a complete study workflow on my own. Mhat Tan showed me how to contribute to a shared product with a different platform and a different set of constraints. Both projects reminded me that building software involves asking good questions, checking assumptions, and improving the parts that users actually touch.

I am still learning, and that is part of what makes this journey interesting. My advice to someone starting out is to choose a real idea and build the smallest useful path through it. Follow the data from the first click or voice input to the final result. Each connection you understand makes the next one less intimidating.

You can see more of my work on my [portfolio](https://mintayza.vercel.app/).
