| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Moovit |
| Assumption | A3 — Planners optimise mainly for travel time |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, moovit, A3, personal-goal, crowding, route-options, aggregator |

# Moovit — A3, personal goal

Question for the tool: can the user choose a goal: arrive sooner, avoid crowding, fewer changes, walk less?

Answer from the source: **partial**.

## Some goals exist as route options

> "Least walking, fewest transfers, choice of modes."

Two of the four goals in the question (fewer changes, walk less) can be chosen.

Confidence: low. Marked *(to verify)* in the source.

## Avoiding crowding is not a goal

The source says "no crowding goal" for Moovit, and for the five tools together:

> "Avoiding crowding is not a goal the user can choose in any of them"

Confidence: low. Marked *(to verify)* in the source.

## The goal is not kept when the route changes

This is a gap across all five tools, Moovit included. Re-planning in Moovit is manual, so the user sets the goal again in the new search.

> "no tool keeps the goal active when the route changes during the trip"

Confidence: low. Deduction of a desk analysis.

## What it means for the commuter

The commuter can ask for fewer changes or less walking before leaving, but cannot ask to avoid crowding. A3 looks partly confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

A crowding goal needs crowding data, and the source warns that the solution depends "on crowding data that may not be available".

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- Which goals can be chosen in Moovit, where in the interface, and are they remembered?
- Is crowding shown, for which modes, and can it change the route proposed?
