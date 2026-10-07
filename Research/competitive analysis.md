## Prompt used

Tool: Claude Code (Claude Opus 5.5), with [Brief.md](../Brief.md) and [Project.md](../Project.md) as input.

```text
create a new markdown file called competitive analysis.md and write the competitive analysis of existing tools to commute considering Brief.md and Project.md: Google Maps, Moovit, Citymapper, ATM Milano, Trenord. Include in the file the prompt and put it on top of the entire text
```

---

# Competitive analysis

An analysis of five tools that a commuter around Milan can use today: Google Maps, Moovit, Citymapper, ATM Milano, Trenord.
It covers Idea 1 of [Brief.md](../Brief.md) (the multimodal commute), as framed in [Project.md](../Project.md).

**Status: desk analysis, not yet tested.**
This file is based on what is generally known about each app, not on a hands-on test. Apps change often and features differ from city to city, so every cell marked *(to verify)* must be checked during the tool review in [plan.md](plan.md), on the fixed scenario: a trip from the outskirts of Milan to an office in the centre at rush hour, with at least one change.

## What I compare

The criteria come from the four assumptions in the "Why now" section of [Project.md](../Project.md) and from the success scenario.

| Code | Assumption in Project.md | Question for each tool |
|---|---|---|
| A1 | Real-time information is split between operators and apps | Does it show real-time data for all the operators of the trip (ATM and Trenord) in one place? |
| A2 | Planners calculate the route once, at departure | Does it follow the user during the trip and propose an alternative when something changes? |
| A3 | Planners optimise mainly for travel time | Can the user choose a goal: arrive sooner, avoid crowding, fewer changes, walk less? |
| A4 | Accessibility information is incomplete and split between operators, and planners do not treat it as a requirement for the whole trip | Does it give information for people with disabilities (step-free routes, lifts, accessible vehicles, assistance, screen reader support) for every leg and change, and does it keep accessibility as a requirement when the route changes? |

# Summary
The analysis compares each tool against the four "Why now" assumptions in Project.md:

## Real-time information in one place: looks partly confirmed. 
Google Maps, Moovit and Citymapper cover the whole trip, but the most reliable delay data and the tickets stay in the ATM and Trenord apps.
## Route calculated once at departure: looks confirmed for four of the five.
 Citymapper's "Go" mode is the closest to re-planning during the trip; none seems to warn before a connection is missed and propose an alternative.
## Optimised mainly for time: looks partly confirmed. 
Fewer changes and less walking exist as filters; avoiding crowding is not a selectable goal in any of them.
## Accessibility information incomplete and split: looks partly confirmed.
Google Maps and Moovit offer a wheelchair-accessible route option, but lift status and assistance stay with ATM and Trenord, and no tool seems to keep accessibility as a requirement when the route changes during the trip.

It also has a strengths and weaknesses section per tool, plus the opportunity and risks for the project.


## The five tools

| Tool | Type | Who makes it | Coverage for a Milan commuter |
|---|---|---|---|
| Google Maps | General map app with a transit planner | Google | All modes and operators, as far as the operators publish their data |
| Moovit | Public transport planner | Moovit (Mobileye / Intel group) | All public transport operators in the Milan area |
| Citymapper | Urban multimodal planner | Citymapper (owned by Via) | Milan area, public transport plus shared bikes, scooters and taxis |
| ATM Milano | Official operator app | ATM | ATM network: metro, tram, bus. Suburban rail only in part *(to verify)* |
| Trenord | Official operator app | Trenord | Regional and suburban trains in Lombardy only |

Two groups appear: three **aggregators** (Google Maps, Moovit, Citymapper) that cover the whole trip, and two **operator apps** (ATM Milano, Trenord) that cover only their own network but own the data and the tickets.

## Comparison against the assumptions

| Tool | A1 — real time in one place | A2 — follows the trip and re-plans | A3 — personal goal | A4 — accessibility |
|---|---|---|---|---|
| Google Maps | Partial. Real-time departures depend on the feed of each operator; Trenord delays may be missing or late *(to verify)* | Weak. Step-by-step guidance and alerts to get off, but no automatic new route when a connection is missed *(to verify)* | Partial. Options for fewer transfers, less walking and preferred modes. Crowding is shown as information, not as a goal | Partial. "Wheelchair accessible" route option and accessibility details for places, such as a step-free entrance. Works with screen readers *(to verify for Milan)* |
| Moovit | Partial to good. Real-time arrivals and service alerts for several operators, plus reports from users *(to verify for Trenord)* | Partial. "Live Directions" follows the trip with get-off alerts; re-planning is started by the user *(to verify)* | Partial. Least walking, fewest transfers, choice of modes. No crowding goal *(to verify)* | Partial. Wheelchair-accessible route option and station accessibility where the operator provides it. Good screen reader support *(to verify for Milan)* |
| Citymapper | Partial to good. Real-time departures and disruption notices in the route results *(to verify for Trenord)* | Best of the five. "Go" mode follows the trip and can suggest a new route when the user is off plan or late *(to verify how it reacts to a delayed train)* | Partial. Route types such as fast, simple (fewer changes), less walking. No crowding goal *(to verify)* | Unclear. Step-free route option in some cities *(to verify if available for Milan)* |
| ATM Milano | Only ATM. Waiting times at stops and line status; no train delays | No. Planner gives a route at departure; news on disruptions is separate from the planned trip | Weak. Few route options *(to verify)* | Partial. Accessible metro stations and lifts, including lifts out of service *(to verify what is in the app and what is only on the website)* |
| Trenord | Only Trenord. Real-time train status and delay, notifications on chosen trains or lines | No re-planning. It tells the user the train is late but does not say what to do next | Weak. Search by time. May show how full a train is expected to be *(to verify)* | Partial. Accessible stations and trains; assistance for reduced mobility to be booked in advance *(to verify if possible in the app)* |

On accessibility, two gaps appear across the five tools. Accessibility is a filter set before the search, not a requirement that stays active when the route changes during the trip. And a lift out of service is not treated as a disruption that triggers a new route. Needs other than reduced mobility (visual, hearing, cognitive) are covered mainly by the accessibility features of the phone, not by specific route information.

## Tool by tool

### Google Maps

- **Strengths:** already on almost every phone; one planner for walking, public transport, car and bike; route options (fewer transfers, less walking, preferred modes); shows how crowded a line usually is where data exists.
- **Weaknesses:** the quality of real-time data depends on what each operator publishes; the transit route is calculated at departure and the user has to search again after a missed connection; the goal is set in a filter, not remembered as "the goal of today".
- **Accessibility:** a "wheelchair accessible" route option exists, but it depends on the data each operator publishes and does not know if a lift is out of service today *(to verify for Milan)*.
- **For the commuter in Project.md:** good for planning before leaving, weak in the moment when the train is late.

### Moovit

- **Strengths:** built only for public transport; wide coverage of local operators; real-time arrivals, service alerts and user reports; Live Directions with get-off alerts; favourite lines with notifications.
- **Weaknesses:** advertising in the free version; alerts are about lines, not about the effect on *this* trip and *this* connection; re-planning is manual.
- **Accessibility:** wheelchair-accessible route option and good screen reader support; station accessibility only where the operator provides it *(to verify for Milan)*.
- **For the commuter in Project.md:** it tells them something is wrong, but they still have to work out the alternative.

### Citymapper

- **Strengths:** the clearest comparison of route types; "Go" mode follows the trip leg by leg; includes shared bikes, scooters and taxis as part of a mixed route; detailed guidance (where to board, which exit).
- **Weaknesses:** designed for moving inside the city, so coverage and real-time data for trains from the hinterland need checking; the route type is chosen per search, with no crowding goal.
- **Accessibility:** unclear; a step-free route option exists in some cities *(to verify if available for Milan)*, and it is not known if "Go" mode keeps it when it re-plans.
- **For the commuter in Project.md:** the closest existing tool to the design challenge, and the main reference to study.

### ATM Milano

- **Strengths:** official source for metro, tram and bus; waiting times at stops; line status; tickets and season passes in the same app.
- **Weaknesses:** limited to the ATM network, so the train leg of the commute is missing or incomplete; disruption news is a list the user has to read and interpret; little choice of goal.
- **Accessibility:** the source for accessible metro stations and for lifts out of service, but only for the ATM network and separate from the planned route *(to verify what is in the app and what is only on the website)*.
- **For the commuter in Project.md:** needed for tickets and for the city leg, but it only covers half of the trip.

### Trenord

- **Strengths:** official source for train delays, cancellations and platform; notifications on chosen trains or lines; tickets and passes.
- **Weaknesses:** limited to trains; when the train is late the app stops at the information and gives no alternative with metro, bus or tram; nothing links the delay to the next connection.
- **Accessibility:** the source for accessible stations and trains, but only for the train leg; assistance for reduced mobility has to be booked in advance, which does not fit a change of plan during the trip *(to verify if possible in the app)*.
- **For the commuter in Project.md:** the first place where they learn about the delay, and the place where the problem in the success scenario starts.

## What this means for the project

1. **A1 looks partly confirmed.** The aggregators bring operators together, but the most reliable real-time data and the tickets stay in the operator apps. A commuter with a train + metro trip probably uses at least two apps. **### The interviews should check how many, and in which order.**

2. **A2 looks confirmed for four tools out of five.** Only Citymapper follows the trip in a way that is close to re-planning. **No tool seems to warn the user *before* the connection is missed and propose an alternative for the rest of the trip. This is the gap described in the success scenario.**

3. **A3 looks partly confirmed.** Fewer changes and less walking exist as filters in the aggregators. Avoiding crowding is not a goal the user can choose in any of them, and no tool keeps the goal active when the route changes during the trip.

4. **A4 looks partly confirmed.** Google Maps and Moovit offer a wheelchair-accessible route option, so accessibility is not ignored. But lift status and assistance stay in the ATM and Trenord sources, a lift out of service is not treated as a disruption, and no tool seems to keep accessibility as a requirement when the route changes during the trip. A person with a disability probably still has to check each leg and each change themselves. **The interviews should check this with at least one commuter with a disability, as in the desired mix of [plan.md](plan.md) (research question 5).**

# # **Opportunity.** 
**The space that none of the five tools covers is the combination of the four points: one view of the whole trip across ATM and Trenord, an alert tied to the user's next connection, an alternative that still respects the goal chosen for that day, and a route that stays accessible on every leg when it changes. This matches the design challenge in [Project.md](../Project.md).**

# **Risks to keep in mind.**
- The aggregators already have the users and the data; a new feature from Google Maps or Citymapper could close part of the gap.
- The solution depends on real-time data from ATM and Trenord, and on crowding data that may not be available.
- An accessible alternative is only as reliable as the accessibility data behind it: lift status and accessible vehicles may not be published in real time, and a wrong suggestion can leave a person with a disability stuck halfway.
- Commuters know their route well and may already have their own "plan B", so the value has to be clear in the few minutes when something goes wrong.

## To verify in the hands-on review

- [ ] For each aggregator: are Trenord delays shown in real time on the scenario trip?
- [ ] For each tool: what happens on screen when a leg is delayed and the connection is missed?
- [ ] Which goals can be chosen, where in the interface, and are they remembered?
- [ ] Is crowding shown, for which modes, and can it change the route proposed?
- [ ] Does the ATM Milano planner include the suburban train lines?
- [ ] How many apps and how many taps are needed to get from "my train is late" to "this is my new route"?
- [ ] Accessibility: does each tool offer a step-free or wheelchair-accessible route on the scenario trip, and where is the option in the interface?
- [ ] Accessibility: is lift status shown (ATM metro, Trenord stations), and does a lift out of service change the route proposed?
- [ ] Accessibility: can assistance for reduced mobility be requested inside the Trenord app?
- [ ] Accessibility: does the step-free requirement stay active when the route is re-planned during the trip?
- [ ] Accessibility: can the main flow (search a route, read a delay) be completed with a screen reader (VoiceOver or TalkBack)?

After the review, replace each *(to verify)* with what was observed and update the four conclusions above.
