## Who

> Who is the actual user? Not a persona archetype — a specific role, context, and constraint. The more specific the answer, the more useful the research that follows.

An office worker who lives on the outskirts of Milan and travels to and from the office every working day by combining several transport modes (train, metro, bus, tram) in a single trip.
Their constraint is time: they have to arrive by a fixed hour, and each leg of the trip depends on catching the next connection.
Some commuters have a disability (for example reduced mobility or a visual impairment). For them there is a second constraint: every leg and every change of the trip has to be accessible, otherwise the route cannot be used at all.



## What

> What problem exists in their day? Not a feature request — a friction, a gap, a contradiction you can observe or hypothesise from evidence.

The route that is best when they leave home is often no longer the best one halfway through the trip.
A delay or disruption on one leg makes them miss the next connection, and they have to re-plan on the spot.
The "best" route is also not the same every day: sometimes they want to arrive as soon as possible, other times to avoid crowding, change fewer times or walk less.
For a person with a disability, the problem starts earlier: they first have to find a combination of transport modes that gets them to the destination at all. One step, a lift out of service or a vehicle that is not accessible is enough to make the whole route impossible, and when a disruption forces a change of plan, the alternative has to be accessible too.


## Why now

> Why does this problem persist? What has prevented existing tools from solving it? Answering this question defines the actual design challenge.

*(assumptions, to be verified)*
- Real-time information is split between different operators and apps, so the user has to put it together themselves.
- Journey planners calculate the route once, at departure, and do not follow the user during the trip to propose an alternative when something changes.
- Planners optimise mainly for travel time and give little room to personal goals such as crowding, number of changes or walking distance.
- Accessibility information (step-free access, lifts in service, accessible vehicles, assistance) is incomplete and split between operators, and planners do not treat it as a requirement for the whole trip, so a person with a disability has to check each leg and each change themselves.

**The design challenge is to adapt the route during the trip, according to the goal the user has chosen for that day and to their accessibility needs.**


## What success

> What does a successful outcome look like at the end of this course? One specific use-case scenario, described in one precise sentence.

A commuter travelling from the outskirts of Milan to the office is told that their train is delayed and, before they miss the connection, receives an alternative combination of transport modes that still respects the goal they chose for that day and their accessibility needs.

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

