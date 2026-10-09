| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Citymapper |
| Assumption | A2 — Planners calculate the route once, at departure |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, citymapper, A2, re-planning, go-mode, missed-connection, reference, aggregator |

# Citymapper — A2, follows the trip and re-plans

Question for the tool: does it follow the user during the trip and propose an alternative when something changes?

Answer from the source: **best of the five**.

## "Go" mode follows the trip and can suggest a new route

> ""Go" mode follows the trip and can suggest a new route when the user is off plan or late"

It is the only tool of the five that does something close to re-planning during the trip.

Confidence: low. Marked *(to verify how it reacts to a delayed train)* in the source.

## Guidance is detailed, leg by leg

"Go" mode follows the trip "leg by leg", with detailed guidance: "where to board, which exit".

Confidence: medium. Known feature of the product; not observed on the scenario trip.

## It reacts to the user, maybe not to the train

The source describes re-planning "when the user is off plan or late". It is not known how "Go" mode reacts when the train is late and the user is still on plan.

Confidence: low. Open point in the source.

## No warning before the connection is missed

This is a gap across all five tools, Citymapper included.

> "No tool seems to warn the user *before* the connection is missed and propose an alternative for the rest of the trip."

Confidence: low. The source says "seems"; to check in the hands-on review.

## What it means for the commuter

> "the closest existing tool to the design challenge, and the main reference to study"

A2 looks not confirmed, or only partly, for this tool: it is the exception among the five.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

> "a new feature from Google Maps or Citymapper could close part of the gap"

Citymapper is the tool closest to closing it.

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- What happens on screen in Citymapper "Go" mode when a leg is delayed and the connection is missed?
- How many apps and how many taps are needed to get from "my train is late" to "this is my new route"?
