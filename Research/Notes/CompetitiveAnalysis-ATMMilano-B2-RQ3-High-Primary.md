| Field | Value |
|---|---|
| Source | [Competitive-analysis2.md](../DeskResearch/Competitive-analysis2.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Medium — it follows from the app being the operator's app; not observed on the scenario trip |
| Tags | competitive-analysis, atm, operator-app, B2, RQ3, real-time, waiting-time, line-status, own-network-only |
| Related | [Plan2.md](../Plan2.md), [CompetitiveAnalysis-ATMMilano-B1-RQ1-High-Primary.md](CompetitiveAnalysis-ATMMilano-B1-RQ1-High-Primary.md), [CompetitiveAnalysis-ATMMilano-B3-RQ2-High-Primary.md](CompetitiveAnalysis-ATMMilano-B3-RQ2-High-Primary.md), [CompetitiveAnalysis-ATMMilano-B4-RQ4-High-Primary.md](CompetitiveAnalysis-ATMMilano-B4-RQ4-High-Primary.md), [CompetitiveAnalysis-AllTools-All-All-GapRisksAndOpenChecks.md](CompetitiveAnalysis-AllTools-All-All-GapRisksAndOpenChecks.md), [Interview-C2-B2-RQ3-High-Primary.md](Interview-C2-B2-RQ3-High-Primary.md) |
| Subject | ATM Milano — official operator app (metro, tram, bus) |
| Assumption | B2 — Real-time information is split between operators and apps |
| Research question | RQ3 — Do they have to combine information from several operators and apps? (tool side) |
| Reading | Supports — official real-time data, for the ATM network only |

# ATM Milano — B2, real time in one place

## Answer from the source: only ATM

> "Waiting times at stops and line status; no train delays"

Source: comparison table, row ATM Milano, column B2.

## The official source for the city leg

ATM Milano is the "official source for metro, tram and bus". The operator apps know the delay first, but only for their own network.

Source: "Tool by tool", ATM Milano, strengths; "The six tools".

## It covers the connection, not the leg where the delay starts

> "it covers the connection, not the leg where the delay usually starts"

A commuter with a train + metro trip "probably uses at least two apps to understand a delay".

Source: "Tool by tool", ATM Milano; "What this means for the project", point 2.

## A structural dependency for the project

The solution "depends on real-time data from ATM and Trenord". ATM is one of the two owners of those data.

Source: "Risks to keep in mind".

## Signals

Same pain point, the ATM app covers only the city leg, seen from the tool and from its user: see [Interview-C2-B2-RQ3-High-Primary.md](Interview-C2-B2-RQ3-High-Primary.md).
