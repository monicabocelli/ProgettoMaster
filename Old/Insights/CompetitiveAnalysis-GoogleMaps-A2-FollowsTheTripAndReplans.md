| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Google Maps |
| Assumption | A2 — Planners calculate the route once, at departure |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, google-maps, A2, re-planning, missed-connection, aggregator |

# Google Maps — A2, follows the trip and re-plans

Question for the tool: does it follow the user during the trip and propose an alternative when something changes?

Answer from the source: **weak**.

## It guides the trip, but does not re-plan it

Google Maps follows the user with step-by-step guidance and alerts to get off. It does not propose a new route by itself when the plan fails.

> "no automatic new route when a connection is missed"

Confidence: low. Marked *(to verify)* in the source.

## The user has to search again

> "the transit route is calculated at departure and the user has to search again after a missed connection"

The work of re-planning stays with the commuter, in the moment when they have the least time.

Confidence: low. Not observed on the scenario trip.

## No warning before the connection is missed

This is a gap across all five tools, Google Maps included.

> "No tool seems to warn the user *before* the connection is missed and propose an alternative for the rest of the trip."

Confidence: low. The source says "seems"; to check in the hands-on review.

## What it means for the commuter

> "good for planning before leaving, weak in the moment when the train is late"

A2 looks confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

Google Maps already has the users and the data.

> "a new feature from Google Maps or Citymapper could close part of the gap"

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- What happens on screen in Google Maps when a leg is delayed and the connection is missed?
- How many apps and how many taps are needed to get from "my train is late" to "this is my new route"?
