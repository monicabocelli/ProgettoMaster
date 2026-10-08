| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Trenord |
| Assumption | A1 — Real-time information is split between operators and apps |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, trenord, A1, real-time, train-delays, notifications, tickets, operator-app |

# Trenord — A1, real time in one place

Question for the tool: does it show real-time data for all the operators of the trip (ATM and Trenord) in one place?

Answer from the source: **only Trenord**.

## Official real-time data, for trains only

> "Real-time train status and delay, notifications on chosen trains or lines"

Trenord is the "official source for train delays, cancellations and platform". It owns the data that the aggregators may show late or not at all.

Confidence: medium. It follows from the app being the operator's app; not observed on the scenario trip.

## Nothing about the city leg

The app covers "regional and suburban trains in Lombardy only". Metro, tram and bus are not there.

Confidence: medium. It follows from the coverage of the app.

## Tickets are in the same app

Tickets and passes are in the Trenord app. This is a reason to keep it on the phone, even when the planning is done in another app.

Confidence: medium. Known feature of the app.

## Real time is split by design

The operator apps "cover only their own network but own the data and the tickets". The source concludes that a commuter with a train + metro trip "probably uses at least two apps".

Confidence: low. It is a deduction, to check in the interviews (how many apps, and in which order).

## What it means for the commuter

> "the first place where they learn about the delay, and the place where the problem in the success scenario starts"

A1 looks confirmed for this tool.

Confidence: low. Conclusion of a desk analysis.

## Risk for the project

The solution "depends on real-time data from ATM and Trenord". Trenord is one of the two owners of that data.

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- Are Trenord delays shown in real time in each aggregator on the scenario trip, or only in the Trenord app?
