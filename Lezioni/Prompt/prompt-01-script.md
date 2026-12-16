---
title: "Example prompt — Write the test script"
date: 2026-12-14
activity: example-prompt
source: "Course material — Lesson 12 · User test"
author: "Alberto — example material"
channel: course
method: prompt example
tags: [prompt, user-test, script]
confidence: high
grade: tertiary
status: complete
related: [prompt-02-agent-run.md, prompt-03-report.md]
---

# Example prompt — Write the test script

Hands-on 01 (18:50–19:10). The agent has read your repo and your spec, so it can write a script that follows paths that really exist. You decide what the test is about and you check every task.

## Prompt

```text
Context: AGENTS.md, the spec, DESIGN.md and the repo.

GOAL OF THE TEST (mine, don't change it):
[One sentence. Example: "Can a commuter see in under 10 seconds
whether their train is late or cancelled?"]

TASK — write a user test script, saved as test/script.md.

Structure:
1. Intro — what the moderator says before the test, 4 sentences.
   Say that we test the product, not the person, and ask them to
   think aloud.
2. Four tasks. Each one is a short scenario a real user would
   have ("You are at the station and want to know..."). For each:
   - the scenario text, as the moderator reads it
   - the expected path: the screens and components a successful
     user goes through (use the real names from the repo)
   - the success criterion: what counts as done
3. Follow-up — three questions for the end.

RULES:
- 12 minutes in total, tester speaking aloud.
- Never name a button, a screen or a component in the scenario
  text. The task must not give the answer.
- Cover at least one non-happy state from the spec (delayed,
  cancelled, empty or error).
- Only paths that exist in the code. If the spec promises
  something that isn't built, list it separately as "not
  testable yet" — don't write a task for it.
- Don't change any file except test/script.md.
```

## After you get the output

- Read each task out loud: does it tell the tester where to click? Rewrite it.
- Open your prototype and walk every expected path once, yourself.
- Cut a task if it doesn't fit in 12 minutes.
