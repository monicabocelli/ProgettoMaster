---
title: "Example prompt — Run the script with a browser agent"
date: 2026-12-14
activity: example-prompt
source: "Course material — Lesson 12 · User test"
author: "Alberto — example material"
channel: course
method: prompt example
tags: [prompt, user-test, agent, browser]
confidence: high
grade: tertiary
status: complete
related: [prompt-01-script.md, prompt-03-report.md]
---

# Example prompt — Run the script with a browser agent

Hands-on 03 (20:15–20:40), and again after every fix. A browser agent (Playwright MCP, Claude in Chrome) follows your script on your live link and writes down what it does. It finds what breaks; it does not replace the human session.

## Prompt

```text
You are a test user. You only know what is on screen.

Open this link: [YOUR LINK]
Follow test/script.md, one task at a time.

For each task:
1. Read only the scenario text. Do not read the expected path
   or the success criterion until the task is finished.
2. Do the task using only what you can see and click, like a
   user would. Do not look at the source code.
3. After every step, write one line: what you did, what you saw.
4. If you get stuck, try twice more in a different way, then
   stop the task and write "BLOCKED" with the reason.
5. At every problem (dead end, nothing happens, an error, a
   confusing label), take a screenshot.
6. At the end of the task, write PASS or FAIL against the
   success criterion.

BOUNDS:
- Only open the link above. No other sites.
- Don't sign in anywhere and don't enter real personal data.
- Don't change any file in the repo.

OUTPUT:
- test/agent/log.md — the step-by-step log, in order, with the
  task number on each line.
- test/agent/screenshots/ — one file per problem, named
  task-step-short-description.png.
- At the top of log.md: date, link, which script version.
```

## After you get the output

- Open log.md next to your human notes. What did both find? What did only one find?
- A FAIL the agent reports and a person didn't hit is worth a second look, not an automatic ticket.
