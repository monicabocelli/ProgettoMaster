| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Moovit |
| Assumption | A4 — Accessibility information is incomplete and split between operators, and planners do not treat it as a requirement for the whole trip |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, moovit, A4, accessibility, wheelchair, screen-reader, lift-status, aggregator |

# Moovit — A4, accessibility

Question for the tool: does it give information for people with disabilities (step-free routes, lifts, accessible vehicles, assistance, screen reader support) for every leg and change, and does it keep accessibility as a requirement when the route changes?

Answer from the source: **partial**.

## A wheelchair-accessible route option exists

> "Wheelchair-accessible route option and station accessibility where the operator provides it."

Accessibility is not ignored: the user can ask for an accessible route before the search.

Confidence: low. Marked *(to verify for Milan)* in the source.

## Station accessibility depends on the operator

Moovit shows station accessibility "only where the operator provides it". Lift status and assistance stay in the ATM and Trenord sources.

Confidence: low. Not observed on the scenario trip.

## Good screen reader support

The source says Moovit has "good screen reader support". Needs other than reduced mobility (visual, hearing, cognitive) are covered "mainly by the accessibility features of the phone, not by specific route information".

Confidence: low. Marked *(to verify for Milan)* in the source.

## Accessibility is a filter, not a requirement for the whole trip

This is a gap across all five tools, Moovit included.

> "Accessibility is a filter set before the search, not a requirement that stays active when the route changes during the trip. And a lift out of service is not treated as a disruption that triggers a new route."

Confidence: low. The source says "no tool seems to"; to check in the hands-on review.

## What it means for the commuter

> "A person with a disability probably still has to check each leg and each change themselves."

A4 looks partly confirmed for this tool.

Confidence: low. To check in the interviews with at least one commuter with a disability.

## Risk for the project

An accessible alternative is only as reliable as the data behind it.

> "a wrong suggestion can leave a person with a disability stuck halfway"

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- Does Moovit offer a step-free or wheelchair-accessible route on the scenario trip, and where is the option in the interface?
- Is lift status shown, and does a lift out of service change the route proposed?
- Does the step-free requirement stay active when the route is re-planned during the trip?
- Can the main flow (search a route, read a delay) be completed with a screen reader (VoiceOver or TalkBack)?
