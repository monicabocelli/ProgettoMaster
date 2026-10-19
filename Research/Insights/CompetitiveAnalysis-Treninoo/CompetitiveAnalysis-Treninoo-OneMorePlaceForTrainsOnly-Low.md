| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-09 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code) from the App Store listing and the public repository README, not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on the store listing and the README; coverage of Trenord lines and data source are marked *(to verify)* in the source |
| Tags | competitive-analysis, treninoo, train-tracker, B2, RQ3, real-time, trains-only, platform, italo, strikes, data-source, one-more-app |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md](CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md), [CompetitiveAnalysis-Treninoo-NewSearchByTrainOnly-Low.md](CompetitiveAnalysis-Treninoo-NewSearchByTrainOnly-Low.md), [CompetitiveAnalysis-Treninoo-ShowsDelayNotWhatFollows-Low.md](CompetitiveAnalysis-Treninoo-ShowsDelayNotWhatFollows-Low.md), [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [Reviews-Treninoo-FastTrainStatusForCommuters-Medium.md](../Reviews-Treninoo/Reviews-Treninoo-FastTrainStatusForCommuters-Medium.md) |
| Subject | Treninoo — independent train tracker, free and open source |
| Assumption | B2 — Real-time information is split between operators and apps |
| Research question | RQ3 — Do they have to combine information from several operators and apps? (tool side) |
| Reading | Supports — one more place to look, for trains only |

# Treninoo — B2, real time in one place

## Answer from the source: only trains

> "Real-time delay and platform, station departures and arrivals; no metro, tram or bus *(to verify for Trenord lines)*"

Source: comparison table, row Treninoo, column B2.

## A third kind of tool

Treninoo "does not own the data or sell tickets". Its aim is "to show the status of a train faster than the other train apps". It covers trains across Italy, Italo included, and gives notices about strikes.

Source: "The six tools"; "Tool by tool", Treninoo, strengths.

## It adds a place to look

> "Treninoo adds one more place to look, for trains only."

Source: Summary.

## Where the data come from is not stated

The source of its data, and how fresh they are compared with the Trenord app, "is not stated *(to verify)*".

Source: "Tool by tool", Treninoo, weaknesses.

## To verify

Does it show the trains of the scenario trip (Trenord suburban and regional lines), and is the delay the same as in the Trenord app and on the station display?

Source: "To verify in the hands-on review".

## Signals

Same pain point, Treninoo is one more place to look for train delays, seen from the tool and from its users: see [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [Reviews-Treninoo-FastTrainStatusForCommuters-Medium.md](../Reviews-Treninoo/Reviews-Treninoo-FastTrainStatusForCommuters-Medium.md).
