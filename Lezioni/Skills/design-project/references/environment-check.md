# Environment check (optional)

Run this only if the student wants to work with files and git, as in the course. In the Claude app, skip it: the phase skills offer a fallback wherever git or an editor is needed.

## What the course sets up in the first lesson

1. **A GitHub account and a working repository** for the project.
2. **An editor with an AI agent** — any editor where the agent can read and write the project files.
3. **A first AI-generated change and a commit**, to prove the loop works: ask the agent to create or change one small file, review the change, commit it.

## Check, one item at a time

- Can the agent read and write files in the project folder? Create `brief.md` as the test.
- Is the folder a git repository? If not, and the student wants git, run `git init` with their agreement.
- Can the student open `index.html` in a browser? A double-click is enough; a simple local server is fine too.

## Why it matters

Every phase writes plain files. Git is the safety net: commit before every generation step, so every AI change can be reviewed as a diff and undone in one command.
