| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Moovit |
| Assumption | A2 — Planners calculate the route once, at departure |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, moovit, A2, re-planning, live-directions, missed-connection, aggregator |

# Moovit — A2, follows the trip and re-plans

Question for the tool: does it follow the user during the trip and propose an alternative when something changes?

Answer from the source: **partial**.

## Live Directions follows the trip

> ""Live Directions" follows the trip with get-off alerts; re-planning is started by the user"

Moovit stays with the user during the trip, but only to guide the route already chosen.

Confidence: low. Marked *(to verify)* in the source.

## Re-planning is manual

The source lists "re-planning is manual" as a weakness. When something changes, the user has to start a new search.

Confidence: low. Not observed on the scenario trip.

## Alerts do not say what happens to the connection

> "alerts are about lines, not about the effect on *this* trip and *this* connection"

The user knows a line has a problem, but has to understand alone if the next change is at risk.

Confidence: low. Not observed on the scenario trip.

## No warning before the connection is missed

This is a gap across all five tools, Moovit included.

> "No tool seems to warn the user *before* the connection is missed and propose an alternative for the rest of the trip."

Confidence: low. The source says "seems"; to check in the hands-on review.

## What it means for the commuter

> "it tells them something is wrong, but they still have to work out the alternative"

A2 looks confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

> "The aggregators already have the users and the data"

Moovit already follows the trip; linking its alerts to the planned route would close part of the gap.

Confidence: medium. Structural risk; the second sentence is a deduction, not in the source.

## To verify

- What happens on screen in Moovit when a leg is delayed and the connection is missed?
- How many apps and how many taps are needed to get from "my train is late" to "this is my new route"?
