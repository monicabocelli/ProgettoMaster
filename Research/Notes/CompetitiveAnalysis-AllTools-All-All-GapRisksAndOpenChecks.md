
| Field | Value |
|---|---|
| Source | [Competitive-analysis2.md](../DeskResearch/Competitive-analysis2.md) |
| Date | 2026-10-09 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — conclusions of a desk analysis; the hands-on review listed in the source has not been done |
| Tags | competitive-analysis, all-tools, B1, B2, B3, B4, gap, opportunity, risks, aggregator, operator-app, train-tracker, open-checks |
| Related | [Plan2.md](../Plan2.md), [CompetitiveAnalysis-ATMMilano-B1-RQ1-High-Primary.md](CompetitiveAnalysis-ATMMilano-B1-RQ1-High-Primary.md), [CompetitiveAnalysis-ATMMilano-B2-RQ3-High-Primary.md](CompetitiveAnalysis-ATMMilano-B2-RQ3-High-Primary.md), [CompetitiveAnalysis-ATMMilano-B3-RQ2-High-Primary.md](CompetitiveAnalysis-ATMMilano-B3-RQ2-High-Primary.md), [CompetitiveAnalysis-ATMMilano-B4-RQ4-High-Primary.md](CompetitiveAnalysis-ATMMilano-B4-RQ4-High-Primary.md), [CompetitiveAnalysis-Citymapper-B1-RQ1-High-Primary.md](CompetitiveAnalysis-Citymapper-B1-RQ1-High-Primary.md), [CompetitiveAnalysis-Citymapper-B2-RQ3-High-Primary.md](CompetitiveAnalysis-Citymapper-B2-RQ3-High-Primary.md), [CompetitiveAnalysis-Citymapper-B3-RQ2-High-Primary.md](CompetitiveAnalysis-Citymapper-B3-RQ2-High-Primary.md), [CompetitiveAnalysis-Citymapper-B4-RQ4-High-Primary.md](CompetitiveAnalysis-Citymapper-B4-RQ4-High-Primary.md), [CompetitiveAnalysis-GoogleMaps-B1-RQ1-High-Primary.md](CompetitiveAnalysis-GoogleMaps-B1-RQ1-High-Primary.md), [CompetitiveAnalysis-GoogleMaps-B2-RQ3-High-Primary.md](CompetitiveAnalysis-GoogleMaps-B2-RQ3-High-Primary.md), [CompetitiveAnalysis-GoogleMaps-B3-RQ2-High-Primary.md](CompetitiveAnalysis-GoogleMaps-B3-RQ2-High-Primary.md), [CompetitiveAnalysis-GoogleMaps-B4-RQ4-High-Primary.md](CompetitiveAnalysis-GoogleMaps-B4-RQ4-High-Primary.md), [CompetitiveAnalysis-Moovit-B1-RQ1-High-Primary.md](CompetitiveAnalysis-Moovit-B1-RQ1-High-Primary.md), [CompetitiveAnalysis-Moovit-B2-RQ3-High-Primary.md](CompetitiveAnalysis-Moovit-B2-RQ3-High-Primary.md), [CompetitiveAnalysis-Moovit-B3-RQ2-High-Primary.md](CompetitiveAnalysis-Moovit-B3-RQ2-High-Primary.md), [CompetitiveAnalysis-Moovit-B4-RQ4-High-Primary.md](CompetitiveAnalysis-Moovit-B4-RQ4-High-Primary.md), [CompetitiveAnalysis-Treninoo-B1-RQ1-High-Primary.md](CompetitiveAnalysis-Treninoo-B1-RQ1-High-Primary.md), [CompetitiveAnalysis-Treninoo-B2-RQ3-High-Primary.md](CompetitiveAnalysis-Treninoo-B2-RQ3-High-Primary.md), [CompetitiveAnalysis-Treninoo-B3-RQ2-High-Primary.md](CompetitiveAnalysis-Treninoo-B3-RQ2-High-Primary.md), [CompetitiveAnalysis-Treninoo-B4-RQ4-High-Primary.md](CompetitiveAnalysis-Treninoo-B4-RQ4-High-Primary.md), [CompetitiveAnalysis-Trenord-B1-RQ1-High-Primary.md](CompetitiveAnalysis-Trenord-B1-RQ1-High-Primary.md), [CompetitiveAnalysis-Trenord-B2-RQ3-High-Primary.md](CompetitiveAnalysis-Trenord-B2-RQ3-High-Primary.md), [CompetitiveAnalysis-Trenord-B3-RQ2-High-Primary.md](CompetitiveAnalysis-Trenord-B3-RQ2-High-Primary.md), [CompetitiveAnalysis-Trenord-B4-RQ4-High-Primary.md](CompetitiveAnalysis-Trenord-B4-RQ4-High-Primary.md), [Interview-C1-B2-RQ3-High-Primary.md](Interview-C1-B2-RQ3-High-Primary.md), [Interview-C2-B2-RQ3-High-Primary.md](Interview-C2-B2-RQ3-High-Primary.md), [Interview-C3-B2-RQ3-High-Primary.md](Interview-C3-B2-RQ3-High-Primary.md), [Interview-C3-B4-RQ4-High-Primary.md](Interview-C3-B4-RQ4-High-Primary.md), [Interview-C4-B2-RQ3-High-Primary.md](Interview-C4-B2-RQ3-High-Primary.md), [Interview-C4-B4-RQ4-High-Primary.md](Interview-C4-B4-RQ4-High-Primary.md) |
| Subject | All six tools — Google Maps, Moovit, Citymapper, ATM Milano, Trenord, Treninoo |
| Assumption | All — B1, B2, B3, B4 |
| Research question | All — RQ1 to RQ4 (tool side) |
| Reading | B1 and B2 partly supported, B3 supported, B4 supported for five tools of six |

# All six tools — the gap, the risks and what is still to check

## The delay and the trip are known by different tools

Three groups appear: three aggregators that know the whole trip, two operator apps that know the delay first but only for their own network, and one independent train tracker.

> "The operator app and the train tracker know the delay but not the trip; the aggregator knows the trip but may get the delay late"

Source: "The six tools"; comparison table, closing paragraph.

## The verdict of the source on the four assumptions

- B1, route calculated once and trip not followed: partly confirmed.
- B2, real-time information split: partly confirmed.
- B3, notifications about the service and not the consequence: confirmed.
- B4, alternatives not offered: confirmed for five of the six tools.

Source: Summary; "What this means for the project".

## The gap that none of the six covers

> "No tool seems to warn the user *before* the connection is missed and propose an alternative for the rest of the trip."

The opportunity is the link between the delay and the trip: knowing the usual trip without a navigation being started, reading the delay from the operator that has it first, warning in time, and putting the alternative in the same message.

Source: "What this means for the project", point 4; "Opportunity".

## Risk: the aggregators can close the gap

They "already have the users and the data"; a new feature from Google Maps or Citymapper could close part of the gap.

Source: "Risks to keep in mind".

## Risk: the warning is only as good as the operators' data

If the delay data from ATM and Trenord arrive late or are wrong, the warning is late or wrong too.

Source: "Risks to keep in mind".

## Risk: a wrong warning costs trust

If the app says "change route" and the connection was still possible, "the user loses trust quickly".

Source: "Risks to keep in mind".

## Risk: commuters already have a plan B

They know their route well, so "the value has to be clear in the few minutes when something goes wrong".

Source: "Risks to keep in mind".

## Risk: following without a navigation mode

It means knowing where the user is and when they travel, "which raises questions of battery and privacy".

Source: "Risks to keep in mind".

## What the source asked the interviews to check

If commuters start navigation modes on a trip they know by heart, and how many apps they use to understand a delay, and in which order.

Source: "What this means for the project", points 1 and 2.

## Nothing has been tested yet

The file is a desk analysis. Eleven checks are listed for a hands-on review on a fixed scenario trip, and none is ticked.

Source: "Status"; "To verify in the hands-on review".

## Signals

Same pain point, delay data in the Trenord app can be late or wrong, and a warning built on them would be too: see [CompetitiveAnalysis-Trenord-B2-RQ3-High-Primary.md](CompetitiveAnalysis-Trenord-B2-RQ3-High-Primary.md), [Interview-C1-B2-RQ3-High-Primary.md](Interview-C1-B2-RQ3-High-Primary.md), [Interview-C2-B2-RQ3-High-Primary.md](Interview-C2-B2-RQ3-High-Primary.md), [Interview-C3-B2-RQ3-High-Primary.md](Interview-C3-B2-RQ3-High-Primary.md), [Interview-C4-B2-RQ3-High-Primary.md](Interview-C4-B2-RQ3-High-Primary.md).

Same pain point, commuters already know a backup route before any tool proposes one: see [Interview-C3-B4-RQ4-High-Primary.md](Interview-C3-B4-RQ4-High-Primary.md), [Interview-C4-B4-RQ4-High-Primary.md](Interview-C4-B4-RQ4-High-Primary.md).
