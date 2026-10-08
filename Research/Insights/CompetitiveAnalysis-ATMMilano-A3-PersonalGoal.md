| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | ATM Milano |
| Assumption | A3 — Planners optimise mainly for travel time |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, atm-milano, A3, personal-goal, crowding, route-options, operator-app |

# ATM Milano — A3, personal goal

Question for the tool: can the user choose a goal: arrive sooner, avoid crowding, fewer changes, walk less?

Answer from the source: **weak**.

## Few route options

> "Few route options"

The source also lists "little choice of goal" as a weakness. It does not say which options exist.

Confidence: low. Marked *(to verify)* in the source.

## Avoiding crowding is not a goal

For the five tools together:

> "Avoiding crowding is not a goal the user can choose in any of them"

Confidence: low. Deduction of a desk analysis.

## The goal is not kept when the route changes

The app gives a route at departure and does not re-plan, so there is no moment where a goal could stay active.

> "no tool keeps the goal active when the route changes during the trip"

Confidence: low. Deduction of a desk analysis.

## What it means for the commuter

The commuter gets a route, with little control on what kind of route. A3 looks confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

A crowding goal needs crowding data, and the source warns that the solution depends "on crowding data that may not be available". For metro, tram and bus this data would come from ATM.

Confidence: medium. Structural risk; the second sentence is a deduction, not in the source.

## To verify

- Which goals can be chosen in ATM Milano, where in the interface, and are they remembered?
- Is crowding shown, for which modes, and can it change the route proposed?
