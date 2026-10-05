# Project

Answers to the four framing questions for the two ideas in [Brief.md](Brief.md).
Points marked *(assumption)* go beyond what the brief states and still need to be checked with research.

## Who

> Who is the actual user? Not a persona archetype — a specific role, context, and constraint. The more specific the answer, the more useful the research that follows.

**Idea 1 — Multimodal commuter**
An office worker who lives on the outskirts of Milan and travels to and from the office every working day by combining several transport modes (train, metro, bus, tram) in a single trip.
Their constraint is time: they have to arrive by a fixed hour, and each leg of the trip depends on catching the next connection.

**Idea 2 — Tourist**
A tourist visiting a city they do not know, with a personal list of points of interest and a limited amount of time.
*(assumption)* They are on a short stay of one to three days, move only on foot and by public transport, and are not familiar with the local network or tickets.

## What

> What problem exists in their day? Not a feature request — a friction, a gap, a contradiction you can observe or hypothesise from evidence.

**Idea 1 — Multimodal commuter**
The route that is best when they leave home is often no longer the best one halfway through the trip.
A delay or disruption on one leg makes them miss the next connection, and they have to re-plan on the spot.
The "best" route is also not the same every day: sometimes they want to arrive as soon as possible, other times to avoid crowding, change fewer times or walk less.

**Idea 2 — Tourist**
They know what they want to see, but not in which order to see it or how to move between one place and the next.
They lose part of the little time they have in working out routes, waiting and going back and forth across the city.

## Why now

> Why does this problem persist? What has prevented existing tools from solving it? Answering this question defines the actual design challenge.

**Idea 1 — Multimodal commuter**
*(assumptions, to be verified)*
- Real-time information is split between different operators and apps, so the user has to put it together themselves.
- Journey planners calculate the route once, at departure, and do not follow the user during the trip to propose an alternative when something changes.
- Planners optimise mainly for travel time and give little room to personal goals such as crowding, number of changes or walking distance.

The design challenge is to adapt the route during the trip, according to the goal the user has chosen for that day.

**Idea 2 — Tourist**
*(assumptions, to be verified)*
- Map apps answer the question "how do I get from A to B", not "in which order should I visit these ten places today".
- Tourist guides and apps list what to see but do not connect the list to public transport or to the time the visitor really has.
- Ready-made itineraries are the same for everyone and do not start from the visitor's own list.

The design challenge is to turn a personal list of places into a daily itinerary that is realistic in terms of time and transport.

## What success

> What does a successful outcome look like at the end of this course? One specific use-case scenario, described in one precise sentence.

**Idea 1 — Multimodal commuter**
A commuter travelling from the outskirts of Milan to the office is told that their train is delayed and, before they miss the connection, receives an alternative combination of transport modes that still respects the goal they chose for that day.

**Idea 2 — Tourist**
A tourist with one day in a new city enters the points of interest they want to see and the time they have, and receives an ordered itinerary with the transport modes to take between each stop.

---

## Prompt used

Tool: Claude Code (Claude Opus 5.5), with [Brief.md](Brief.md) as input.

```text
Consider Brief.md file and create a new markdown file called "Project.md" with these following questions:

Who
Who is the actual user? Not a persona archetype — a specific role, context, and constraint. The more specific the answer, the more useful the research that follows.
What
What problem exists in their day? Not a feature request — a friction, a gap, a contradiction you can observe or hypothesise from evidence.
Why now
Why does this problem persist? What has prevented existing tools from solving it? Answering this question defines the actual design challenge.
What success
What does a successful outcome look like at the end of this course? One specific use-case scenario, described in one precise sentence.

Including the prompt used

