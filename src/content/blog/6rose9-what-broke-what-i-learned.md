---
title: "What Broke, What I Learned"
github: 6rose9
cohort: 1
language: en
date: 2026-11-05
tags: [claude-code, debugging, mcp]
repo: https://github.com/6rose9/vibe-code-tours
---

Sample post: shows how a finished blog entry looks. Replace with your own.

## What I tried first

I asked the agent to fix the whole page at once. It rewrote three files and
the layout broke on mobile. I did not know which change caused it.

## How I debugged it

I reverted to the last commit, then changed one file per run and checked the
page after each step. The bug was a fixed width on the card container.

## What I learned

- Small steps make errors easy to find.
- Commit before each agent run so you can roll back.
- Check the page on a phone-sized screen, not only the desktop view.
