| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | ATM Milano |
| Assumption | A1 — Real-time information is split between operators and apps |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, atm-milano, A1, real-time, waiting-times, tickets, operator-app |

# ATM Milano — A1, real time in one place

Question for the tool: does it show real-time data for all the operators of the trip (ATM and Trenord) in one place?

Answer from the source: **only ATM**.

## Official real-time data, for the ATM network only

> "Waiting times at stops and line status; no train delays"

ATM Milano is the official source for metro, tram and bus. It owns the data that the aggregators show.

Confidence: medium. It follows from the app being the operator's app; not observed on the scenario trip.

## The train leg is missing or incomplete

The app is "limited to the ATM network, so the train leg of the commute is missing or incomplete". Coverage is described as "Suburban rail only in part".

Confidence: low. Marked *(to verify)* in the source.

## Tickets are in the same app

Tickets and season passes are in the ATM app. This is a reason to keep it on the phone, even when the planning is done in another app.

Confidence: medium. Known feature of the app.

## Real time is split by design

The operator apps "cover only their own network but own the data and the tickets". The source concludes that a commuter with a train + metro trip "probably uses at least two apps".

Confidence: low. It is a deduction, to check in the interviews (how many apps, and in which order).

## What it means for the commuter

> "needed for tickets and for the city leg, but it only covers half of the trip"

A1 looks confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

The solution "depends on real-time data from ATM and Trenord". ATM is one of the two owners of that data.

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- Does the ATM Milano planner include the suburban train lines?
