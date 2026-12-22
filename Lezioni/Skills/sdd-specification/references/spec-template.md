# spec/spec.md template

ASSUMPTION: the `SU-xx` IDs and the "Versions" section are added by these skills; the course defines the anatomy, the grouping by feature and the source line.

## Anatomy of a unit

- **Actor** — who performs the action: a specific user type, the system itself, a third-party trigger.
- **Action** — what the actor does, or what event occurs.
- **Response** — what the product does in return.
- **Conditions** — under what circumstances the behaviour applies, and what happens at the edges.
- **State changes** — what is different in the system afterwards.
- **Source** — every user story the unit serves, each with its touchpoint and quote.

A unit with no story behind it is a wish. A story with no unit is a requirement that was silently dropped.

A spec is good when it is **verifiable** (either the product does it, or it does not), **shareable** (plain language, no assumptions about the reader) and **promptable** (it can be passed to a model as context without rewriting).

## The file

```markdown
---
title: "Specification — <project>"
status: draft
related: [../ideation/concept.md, ../synthesis/synthesis.md]
---

# Specification — <project>

Stories in: <n> · Units: <n> · Merged units: <n> · Open points decided: <n>

## F-01 — <feature name>

| Unit | Actor | Action | Response | Conditions & edges | State changes | Source |
|---|---|---|---|---|---|---|
| SU-01 | | | | | | US-01 (TP-02, "…"); US-04 (TP-02, "…") — merged |

## F-02 — …

## Visual constraints (optional)

- <max line length, contrast, persistent elements — constraints, not design>

## Coverage map

| Story | Units it feeds |
|---|---|
| US-01 | SU-01, SU-03 |

## Stories that resisted becoming units

- US-xx — <why the logic was too thin>

## Versions

| Date | Units changed | Why | Asked for by |
|---|---|---|---|
```
