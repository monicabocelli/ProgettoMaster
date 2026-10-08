| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Google Maps |
| Assumption | A4 — Accessibility information is incomplete and split between operators, and planners do not treat it as a requirement for the whole trip |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, google-maps, A4, accessibility, wheelchair, lift-status, screen-reader, aggregator |

# Google Maps — A4, accessibility

Question for the tool: does it give information for people with disabilities (step-free routes, lifts, accessible vehicles, assistance, screen reader support) for every leg and change, and does it keep accessibility as a requirement when the route changes?

Answer from the source: **partial**.

## A wheelchair-accessible route option exists

> ""Wheelchair accessible" route option and accessibility details for places, such as a step-free entrance."

Accessibility is not ignored: the user can ask for an accessible route before the search.

Confidence: low. Marked *(to verify for Milan)* in the source.

## The option is only as good as the operators' data

The accessible route "depends on the data each operator publishes" and

> "does not know if a lift is out of service today"

Lift status and assistance stay in the ATM and Trenord sources.

Confidence: low. Not observed on the scenario trip.

## It works with screen readers

The source says Google Maps "works with screen readers". Needs other than reduced mobility (visual, hearing, cognitive) are covered "mainly by the accessibility features of the phone, not by specific route information".

Confidence: low. Marked *(to verify for Milan)* in the source.

## Accessibility is a filter, not a requirement for the whole trip

This is a gap across all five tools, Google Maps included.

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

- Does Google Maps offer a step-free or wheelchair-accessible route on the scenario trip, and where is the option in the interface?
- Is lift status shown, and does a lift out of service change the route proposed?
- Does the step-free requirement stay active when the route is searched again during the trip?
- Can the main flow (search a route, read a delay) be completed with a screen reader (VoiceOver or TalkBack)?
