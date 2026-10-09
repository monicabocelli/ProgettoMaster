| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Trenord |
| Assumption | A3 — Planners optimise mainly for travel time |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, trenord, A3, personal-goal, crowding, train-occupancy, operator-app |

# Trenord — A3, personal goal

Question for the tool: can the user choose a goal: arrive sooner, avoid crowding, fewer changes, walk less?

Answer from the source: **weak**.

## The search is by time

> "Search by time."

The user looks for a train at a certain hour. The source does not describe any choice of goal.

Confidence: low. Not observed on the scenario trip.

## It may show how full a train will be

> "May show how full a train is expected to be"

If true, Trenord has crowding information for the train leg. It is information for the user, not a goal that changes the trains proposed.

Confidence: low. Marked *(to verify)* in the source.

## Avoiding crowding is not a goal

For the five tools together:

> "Avoiding crowding is not a goal the user can choose in any of them"

Confidence: low. Deduction of a desk analysis.

## The goal is not kept when the route changes

The app does not re-plan, so there is no moment where a goal could stay active.

> "no tool keeps the goal active when the route changes during the trip"

Confidence: low. Deduction of a desk analysis.

## What it means for the commuter

The commuter can choose a train by time and maybe see how full it is, but cannot ask for a kind of trip. A3 looks confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

A crowding goal needs crowding data, and the source warns that the solution depends "on crowding data that may not be available". For the train leg this data would come from Trenord.

Confidence: medium. Structural risk; the second sentence is a deduction, not in the source.

## To verify

- Which goals can be chosen in Trenord, where in the interface, and are they remembered?
- Is crowding shown for trains, and can it change the route proposed?
