| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Google Maps |
| Assumption | A3 — Planners optimise mainly for travel time |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, google-maps, A3, personal-goal, crowding, route-options, aggregator |

# Google Maps — A3, personal goal

Question for the tool: can the user choose a goal: arrive sooner, avoid crowding, fewer changes, walk less?

Answer from the source: **partial**.

## Some goals exist as route options

> "Options for fewer transfers, less walking and preferred modes."

Two of the four goals in the question (fewer changes, walk less) can be chosen.

Confidence: medium. Not marked *(to verify)* in the source, but not observed on the scenario trip.

## Crowding is information, not a goal

Google Maps "shows how crowded a line usually is where data exists", but the user cannot ask for a less crowded route.

> "Crowding is shown as information, not as a goal"

Confidence: low. Not observed for Milan lines.

## The goal is a filter, not something the app remembers

> "the goal is set in a filter, not remembered as "the goal of today""

The user sets it again for each search.

Confidence: low. Where the option is in the interface and if it is remembered is to verify.

## The goal is not kept when the route changes

This is a gap across all five tools, Google Maps included.

> "no tool keeps the goal active when the route changes during the trip"

Confidence: low. Deduction of a desk analysis.

## What it means for the commuter

The commuter can ask for fewer changes or less walking before leaving, but cannot ask to avoid crowding, and has to set the goal again after a problem. A3 looks partly confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

A crowding goal needs crowding data, and the source warns that the solution depends "on crowding data that may not be available".

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- Which goals can be chosen in Google Maps, where in the interface, and are they remembered?
- Is crowding shown, for which modes, and can it change the route proposed?
