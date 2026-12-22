# CHANGELOG.md template

ASSUMPTION: the course asks for `CHANGELOG.md` at the root with these columns; the "Open" and "DESIGN.md" sections follow the lesson 09 prompt.

```markdown
# CHANGELOG — <project>

| Date | File | What changed | DESIGN.md section | Made by | Why |
|---|---|---|---|---|---|
| <YYYY-MM-DD> | styles/tokens.css | --color-delay grey → var(--red-600) | §1 Palette | AI | first token pass |
| <YYYY-MM-DD> | styles/tokens.css | --space-md 12px → 16px | §3 Spacing | by hand | cards felt cramped in the delayed state |

## Open

- <gap still not fixed> — <where> — <what>

## DESIGN.md — rules missing or unclear

- <rule> — proposed wording: "…" (the student edits DESIGN.md)
```

Record manual edits too: the agent does not know about them unless it reads them, and a CHANGELOG that marks "by hand" keeps the next prompt from quietly undoing a fix.

The test: give `CHANGELOG.md` and `DESIGN.md`, without the prototype, to a colleague and ask "what changed, and why?". If they can answer, the record is complete.
