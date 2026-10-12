| Field | Value |
|---|---|
| Source | [Competitive-analysis2.md](../DeskResearch/Competitive-analysis2.md) |
| Date | 2026-10-09 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code) from the App Store listing and the public repository README, not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on the store listing and the README; marked *(to verify)* in the source |
| Tags | competitive-analysis, treninoo, train-tracker, B3, RQ2, consequence, train-delay, multi-train-solutions, waiting-time |
| Related | [Plan2.md](../Plan2.md), [CompetitiveAnalysis-AllTools-All-All-GapRisksAndOpenChecks.md](CompetitiveAnalysis-AllTools-All-All-GapRisksAndOpenChecks.md), [CompetitiveAnalysis-Treninoo-B1-RQ1-High-Primary.md](CompetitiveAnalysis-Treninoo-B1-RQ1-High-Primary.md), [CompetitiveAnalysis-Treninoo-B2-RQ3-High-Primary.md](CompetitiveAnalysis-Treninoo-B2-RQ3-High-Primary.md), [CompetitiveAnalysis-Treninoo-B4-RQ4-High-Primary.md](CompetitiveAnalysis-Treninoo-B4-RQ4-High-Primary.md), [Interview-C2-B3-RQ2-High-Primary.md](Interview-C2-B3-RQ2-High-Primary.md) |
| Subject | Treninoo — independent train tracker, free and open source |
| Assumption | B3 — Delay notifications describe the single service, not the consequence for the user's trip |
| Research question | RQ2 — How do they understand what the delay means for the rest of the trip and the next connection? (tool side) |
| Reading | Supports — it shows the delay of the train, not what follows |

# Treninoo — B3, consequence for the trip

## Answer from the source: no

> "It shows the delay of the train."

Source: comparison table, row Treninoo, column B3.

## Solutions with more than one train show the waiting time

The search for solutions shows trips with more than one train and the waiting time between them. It is "not known if a live delay is linked to that change *(to verify)*".
If it were, it would be a consequence for a change between two trains.

Source: comparison table, row Treninoo, column B3.

## It shortens the first step and leaves the other two

> "it shortens the step 'is my train late?', but leaves the two steps that follow, 'will I miss my connection?' and 'what do I do now?', to the user"

Source: "Tool by tool", Treninoo.

## To verify

In a solution with more than one train, does a live delay change the waiting time shown for the change?

Source: "To verify in the hands-on review".

## Signals

Same pain point, Treninoo shows the delay of a train and leaves the connection to the commuter, seen from the tool and from its user: see [Interview-C2-B3-RQ2-High-Primary.md](Interview-C2-B3-RQ2-High-Primary.md).
