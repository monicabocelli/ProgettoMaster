## Who

> Who is the actual user? Not a persona archetype — a specific role, context, and constraint. The more specific the answer, the more useful the research that follows.

A worker who lives on the outskirts of Milan and reaches their workplace every working day by combining several transport modes (train, metro, bus, tram) in a single trip.
Their constraint is the chain of connections: they have to arrive by a fixed hour, and each leg only works if the previous one arrives in time to catch it.


## What

> What problem exists in their day? Not a feature request — a friction, a gap, a contradiction you can observe or hypothesise from evidence.

When one leg of the trip is delayed, the plan made at home stops working, and the worker has to recover from the delay on their own.
They find out late, often already on the platform or on board, when the connection is about to be missed or already gone.
From that moment they have to decide on the spot, in a few minutes and while moving: wait for the next service, change mode, or take a different route.
A delay of a few minutes on the first leg can become a much longer delay at the destination, because the missed connection may not run again for some time.


## Why now

> Why does this problem persist? What has prevented existing tools from solving it? Answering this question defines the actual design challenge.

*(assumptions, to be verified)*
- Journey planners calculate the route once, at departure, and do not follow the user during the trip, so they do not notice when a connection is at risk.
- Real-time information is split between different operators and apps, so the user has to put it together themselves to understand what the delay means for the rest of the trip.
- Delay notifications describe the single service ("train 10 minutes late"), not the consequence for the user's own trip ("you will miss the 8:12 metro").
- The alternatives are not offered: the user has to start a new search from where they are, at the moment when they have the least time and attention.

**The design challenge is to help the commuter recover from a delay during the trip: to tell them in time that a connection is at risk and what to do instead.**


## What success

> What does a successful outcome look like at the end of this course? One specific use-case scenario, described in one precise sentence.

A worker travelling from the outskirts of Milan to their workplace is told, while still on the delayed train, that they will miss their metro connection and receives an alternative combination of transport modes that gets them to work with the smallest possible delay.

---

## Prompt used

Tool: Claude Code (Claude Opus 5.5), with [Brief2.md](Brief2.md) as input.

```text
create a markdown file called Project2.md considering Brief2.md with these following questions:

Who
Who is the actual user? Not a persona archetype — a specific role, context, and constraint. The more specific the answer, the more useful the research that follows.
What
What problem exists in their day? Not a feature request — a friction, a gap, a contradiction you can observe or hypothesise from evidence.
Why now
Why does this problem persist? What has prevented existing tools from solving it? Answering this question defines the actual design challenge.
What success
What does a successful outcome look like at the end of this course? One specific use-case scenario, described in one precise sentence.

Including the prompt used
```
