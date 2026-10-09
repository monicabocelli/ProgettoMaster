| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Citymapper |
| Assumption | A3 — Planners optimise mainly for travel time |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, citymapper, A3, personal-goal, crowding, route-types, aggregator |

# Citymapper — A3, personal goal

Question for the tool: can the user choose a goal: arrive sooner, avoid crowding, fewer changes, walk less?

Answer from the source: **partial**.

## Route types work like goals

> "Route types such as fast, simple (fewer changes), less walking."

Three of the four goals in the question (arrive sooner, fewer changes, walk less) are shown as route types.

Confidence: low. Marked *(to verify)* in the source.

## The clearest comparison of route types

The source lists as a strength "the clearest comparison of route types". Shared bikes, scooters and taxis can be part of a mixed route, so the user has more alternatives to compare.

Confidence: medium. Known feature of the product; not observed on the scenario trip.

## The route type is chosen per search, with no crowding goal

> "the route type is chosen per search, with no crowding goal"

The goal is not remembered, and avoiding crowding cannot be chosen.

Confidence: low. Marked *(to verify)* in the source.

## The goal is not kept when the route changes

This is a gap across all five tools. For Citymapper it matters more, because "Go" mode can suggest a new route during the trip.

> "no tool keeps the goal active when the route changes during the trip"

Confidence: low. Deduction of a desk analysis.

## What it means for the commuter

The commuter can compare routes by goal before leaving, better than in the other tools, but cannot ask to avoid crowding. A3 looks partly confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

A crowding goal needs crowding data, and the source warns that the solution depends "on crowding data that may not be available".

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- Which goals can be chosen in Citymapper, where in the interface, and are they remembered?
- Is crowding shown, for which modes, and can it change the route proposed?
