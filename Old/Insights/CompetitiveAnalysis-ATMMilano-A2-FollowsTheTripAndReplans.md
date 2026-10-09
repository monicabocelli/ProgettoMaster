| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | ATM Milano |
| Assumption | A2 — Planners calculate the route once, at departure |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, atm-milano, A2, re-planning, disruption-news, operator-app |

# ATM Milano — A2, follows the trip and re-plans

Question for the tool: does it follow the user during the trip and propose an alternative when something changes?

Answer from the source: **no**.

## The route is given at departure

> "Planner gives a route at departure; news on disruptions is separate from the planned trip"

The app does not follow the user during the trip.

Confidence: low. Not observed on the scenario trip.

## Disruption news is a list to read

> "disruption news is a list the user has to read and interpret"

The user has to understand alone if a disruption touches their route, and what to do.

Confidence: low. Not observed on the scenario trip.

## It cannot re-plan a trip it does not fully cover

The app is limited to the ATM network, so the train leg is "missing or incomplete". Even with re-planning, it could not propose an alternative for the whole trip.

Confidence: low. Deduction from the coverage described in the source.

## No warning before the connection is missed

This is a gap across all five tools, ATM Milano included.

> "No tool seems to warn the user *before* the connection is missed and propose an alternative for the rest of the trip."

Confidence: low. The source says "seems"; to check in the hands-on review.

## What it means for the commuter

> "needed for tickets and for the city leg, but it only covers half of the trip"

A2 looks confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## To verify

- What happens on screen in ATM Milano when a leg is delayed and the connection is missed?
- How many apps and how many taps are needed to get from "my train is late" to "this is my new route"?
