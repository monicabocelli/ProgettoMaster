| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Tool | ATM Milano |
| Assumption | A4 — Accessibility information is incomplete and split between operators, and planners do not treat it as a requirement for the whole trip |
| Confidence | Low — based on general knowledge of the app, no observation on the Milan scenario trip |
| Tags | competitive-analysis, atm-milano, A4, accessibility, lift-status, metro, operator-app |

# ATM Milano — A4, accessibility

Question for the tool: does it give information for people with disabilities (step-free routes, lifts, accessible vehicles, assistance, screen reader support) for every leg and change, and does it keep accessibility as a requirement when the route changes?

Answer from the source: **partial**.

## ATM is the source for lift status

> "Accessible metro stations and lifts, including lifts out of service"

This is the real-time accessibility information that the aggregators do not have.

Confidence: low. Marked *(to verify what is in the app and what is only on the website)* in the source.

## The information is separate from the planned route

ATM is the source, "but only for the ATM network and separate from the planned route". The user has to check the lifts and the route in two different places.

Confidence: low. Not observed on the scenario trip.

## It covers only the ATM leg

Accessibility of the train leg (stations, trains, assistance) stays with Trenord. The information is split between operators, as the assumption says.

Confidence: medium. It follows from the coverage of the app.

## Accessibility is not a requirement for the whole trip

This is a gap across all five tools, ATM Milano included.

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

- Is lift status shown in the ATM Milano app or only on the website, and does a lift out of service change the route proposed?
- Does ATM Milano offer a step-free or wheelchair-accessible route on the scenario trip, and where is the option in the interface?
- Can the main flow (search a route, read a delay) be completed with a screen reader (VoiceOver or TalkBack)?
