# DESIGN.md template

`DESIGN.md` is not a presentation of the board. It is the single source of truth for every style decision from here on. Its reader is the agent; its author is the student.

```markdown
# DESIGN.md — <project>

## 0. Direction

<The sentence from direction/selection.md, unchanged.>

Principles:
1. <decision> — from <reference note or attribute>
2. …(three to five)

## 1. Palette

| Role | Value | Where it may appear | Where it may not | Register | Source | Replaces token |
|---|---|---|---|---|---|---|
| Primary | | | | | | |
| Secondary | | | | | | |
| Surface | | | | | | |
| State: <each state in the spec> | | | | | | |

Do: … · Don't: …

## 2. Typography

Typefaces, the scale as steps, the hierarchy logic. Each with its source and the token it replaces.

Do: … · Don't: …

## 3. Spacing and density

The spacing scale; how tight or open each kind of screen is, and what that communicates.

Do: … · Don't: …

## 4. Interaction

Transitions, state changes, feedback: what moves, how fast, and what never moves.

Do: … · Don't: …

## 5. Tone

The register, including the voice of the copy in error and edge states.

Do: … · Don't: …

## 6. References

- `direction/references/<file>.md` — one line on what it gives the direction.

## Conflicts with the design system

- <rule> — design system says … — direction wins because …
```

Write `VALUE TO DECIDE` wherever the references do not support a value. The student decides each one.
