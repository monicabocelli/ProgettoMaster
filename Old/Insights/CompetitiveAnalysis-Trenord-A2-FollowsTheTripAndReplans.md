| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Trenord |
| Assumption | A2 — Planners calculate the route once, at departure |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, trenord, A2, re-planning, train-delays, missed-connection, operator-app |

# Trenord — A2, follows the trip and re-plans

Question for the tool: does it follow the user during the trip and propose an alternative when something changes?

Answer from the source: **no re-planning**.

## It says the train is late, not what to do

> "It tells the user the train is late but does not say what to do next"

The app follows the train, not the user's trip.

Confidence: low. Not observed on the scenario trip.

## No alternative with other modes

> "when the train is late the app stops at the information and gives no alternative with metro, bus or tram"

The app is limited to trains, so it cannot propose a route with ATM.

Confidence: medium. It follows from the coverage of the app.

## The delay is not linked to the next connection

> "nothing links the delay to the next connection"

The user has to calculate alone if the metro or bus after the train is still possible.

Confidence: low. Not observed on the scenario trip.

## No warning before the connection is missed

This is a gap across all five tools, Trenord included.

> "No tool seems to warn the user *before* the connection is missed and propose an alternative for the rest of the trip."

Confidence: low. The source says "seems"; to check in the hands-on review.

## What it means for the commuter

> "the first place where they learn about the delay, and the place where the problem in the success scenario starts"

A2 looks confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## To verify

- What happens on screen in Trenord when a leg is delayed and the connection is missed?
- How many apps and how many taps are needed to get from "my train is late" to "this is my new route"?
