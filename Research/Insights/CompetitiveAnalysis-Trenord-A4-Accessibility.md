| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | Trenord |
| Assumption | A4 — Accessibility information is incomplete and split between operators, and planners do not treat it as a requirement for the whole trip |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, trenord, A4, accessibility, assistance, reduced-mobility, stations, operator-app |

# Trenord — A4, accessibility

Question for the tool: does it give information for people with disabilities (step-free routes, lifts, accessible vehicles, assistance, screen reader support) for every leg and change, and does it keep accessibility as a requirement when the route changes?

Answer from the source: **partial**.

## Trenord is the source for accessible stations and trains

> "Accessible stations and trains; assistance for reduced mobility to be booked in advance"

This is the accessibility information for the train leg that the aggregators depend on.

Confidence: low. Marked *(to verify if possible in the app)* in the source.

## Assistance booked in advance does not fit a change of plan

Assistance for reduced mobility "has to be booked in advance, which does not fit a change of plan during the trip". If the train is late or cancelled, the booked assistance may not follow the new route.

Confidence: low. The first part is from the source; the second sentence is a deduction.

## It covers only the train leg

Trenord is the source "but only for the train leg". Lifts and accessible stations of the metro stay with ATM. The information is split between operators, as the assumption says.

Confidence: medium. It follows from the coverage of the app.

## Accessibility is not a requirement for the whole trip

This is a gap across all five tools, Trenord included.

> "a lift out of service is not treated as a disruption that triggers a new route"

Needs other than reduced mobility (visual, hearing, cognitive) are covered "mainly by the accessibility features of the phone, not by specific route information".

Confidence: low. To check in the hands-on review.

## What it means for the commuter

> "A person with a disability probably still has to check each leg and each change themselves."

A4 looks partly confirmed for this tool.

Confidence: low. To check in the interviews with at least one commuter with a disability.

## Risk for the project

> "lift status and accessible vehicles may not be published in real time, and a wrong suggestion can leave a person with a disability stuck halfway"

Confidence: medium. Structural risk, does not depend on the hands-on test.

## To verify

- Can assistance for reduced mobility be requested inside the Trenord app?
- Is lift status shown for Trenord stations, and does a lift out of service change the route proposed?
- Can the main flow (search a route, read a delay) be completed with a screen reader (VoiceOver or TalkBack)?
