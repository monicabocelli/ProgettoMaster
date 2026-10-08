| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Citymapper |
| Assumption | A4 — Accessibility information is incomplete and split between operators, and planners do not treat it as a requirement for the whole trip |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, citymapper, A4, accessibility, step-free, go-mode, aggregator |

# Citymapper — A4, accessibility

Question for the tool: does it give information for people with disabilities (step-free routes, lifts, accessible vehicles, assistance, screen reader support) for every leg and change, and does it keep accessibility as a requirement when the route changes?

Answer from the source: **unclear**.

## A step-free option exists, but maybe not in Milan

> "Step-free route option in some cities"

It is the least clear of the five tools on accessibility.

Confidence: low. Marked *(to verify if available for Milan)* in the source.

## It is not known if "Go" mode keeps the step-free route

> "it is not known if "Go" mode keeps it when it re-plans"

Citymapper is the tool closest to re-planning during the trip, so this is the place where accessibility as a requirement for the whole trip could be tested.

Confidence: low. Open point in the source.

## Accessibility is a filter, not a requirement for the whole trip

This is a gap across all five tools.

> "Accessibility is a filter set before the search, not a requirement that stays active when the route changes during the trip. And a lift out of service is not treated as a disruption that triggers a new route."

Lift status and assistance stay in the ATM and Trenord sources.

Confidence: low. The source says "no tool seems to"; to check in the hands-on review.

## Other needs are left to the phone

Needs other than reduced mobility (visual, hearing, cognitive) are covered "mainly by the accessibility features of the phone, not by specific route information". The source says nothing specific about screen reader support in Citymapper.

Confidence: low. Not checked.

## What it means for the commuter

> "A person with a disability probably still has to check each leg and each change themselves."

A4 cannot be judged for this tool before the hands-on review.

Confidence: low. To check in the interviews with at least one commuter with a disability.

## Risk for the project

An accessible alternative is only as reliable as the data behind it.

> "a wrong suggestion can leave a person with a disability stuck halfway"

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- Does Citymapper offer a step-free or wheelchair-accessible route on the scenario trip, and where is the option in the interface?
- Is lift status shown, and does a lift out of service change the route proposed?
- Does the step-free requirement stay active when "Go" mode re-plans the route during the trip?
- Can the main flow (search a route, read a delay) be completed with a screen reader (VoiceOver or TalkBack)?
