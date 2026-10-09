| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Google Maps |
| Assumption | A1 — Real-time information is split between operators and apps |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, google-maps, A1, real-time, trenord, atm, aggregator |

# Google Maps — A1, real time in one place

Question for the tool: does it show real-time data for all the operators of the trip (ATM and Trenord) in one place?

Answer from the source: **partial**.

## Real-time data depends on each operator's feed

Google Maps is an aggregator: it covers all modes and operators, but only "as far as the operators publish their data". It does not own the real-time data. The quality of what the commuter sees is decided by ATM and Trenord, not by Google.

> "Real-time departures depend on the feed of each operator"

Confidence: medium. This is how the aggregator model works in general; the quality of the Milan feeds is not checked.

## Trenord delays may be missing or late

On a train + metro commute, the train leg is the weak point. The source says Trenord delays "may be missing or late" in Google Maps.

Confidence: low. Marked *(to verify)* in the source.

## Crowding, temperature and accessibility alerts come from other commuters

Alerts about temperature, crowding and accessibility depend on content published by commuters, not on an operator feed. Crowding is shown as how crowded a line *usually* is, "where data exists". So this information is not complete and not truly live.

Confidence: low. Not observed for Milan lines.

## Lift status is not known in real time

The "wheelchair accessible" route option depends on the data each operator publishes.

> "does not know if a lift is out of service today"

A lift out of service is real-time information that stays outside Google Maps, in the ATM and Trenord sources.

Confidence: low. Marked *(to verify for Milan)* in the source.

## The most reliable delay data stays in the operator apps

Google Maps covers the whole trip in one view, but "the most reliable delay data and the tickets stay in the ATM and Trenord apps". The source concludes that a commuter with a train + metro trip "probably uses at least two apps".

Confidence: low. It is a deduction, to check in the interviews (how many apps, and in which order).

## What it means for the commuter

> "good for planning before leaving, weak in the moment when the train is late"

Google Maps brings the trip into one place, but not reliable real-time data for every leg. A1 looks partly confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

Google Maps already has the users and the data: a new feature could close part of the gap. A new solution would depend on the same ATM and Trenord real-time feeds that limit Google Maps today.

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- Are Trenord delays shown in real time in Google Maps on the scenario trip (outskirts of Milan to the centre, rush hour, at least one change)?
- Are ATM waiting times in Google Maps the same as in the ATM Milano app?
- Is crowding shown for the lines of the scenario trip, and is it live or historical?
