## Prompt used

Tool: Claude Code (Claude Opus 5.5), with [Brief2.md](../../Brief2.md) and [Project2.md](../../Project2.md) as input.

```text
create a new markdown file called competitive analysis2.md and write the competitive analysis of existing tools to commute considering Brief2.md and Project2.md: Google Maps, Moovit, Citymapper, ATM Milano, Trenord. Include in the file the prompt and put it on top of the entire text
```

Update of 2026-10-09, to add a sixth tool:

```text
add Treninoo app in the competitiveanalysis2.md and update the file
```

---

# Competitive analysis

An analysis of six tools that a commuter around Milan can use today: Google Maps, Moovit, Citymapper, ATM Milano, Trenord, Treninoo.
It covers the idea in [Brief2.md](../../Brief2.md) (recovering from a delay during a multimodal commute), as framed in [Project2.md](../../Project2.md).

**Status: desk analysis, not yet tested.**
This file is based on what is generally known about each app, not on a hands-on test. Apps change often and features differ from city to city, so every cell marked *(to verify)* must be checked during the tool review in [Plan2.md](../Plan2.md), on the fixed scenario: a trip from the outskirts of Milan to a workplace in the centre at rush hour, with a train leg that arrives late and a metro connection at risk.
The Treninoo parts are based on its App Store listing and on the README of its public repository, read on 2026-10-09 (see [Sources for Treninoo](#sources-for-treninoo)); the app itself was not tested.

## What I compare

The criteria come from the four assumptions in the "Why now" section of [Project2.md](../../Project2.md) and from the success scenario.
The codes are B1–B4, to keep them separate from the A1–A4 codes of the first analysis in [Competitive-analysis.md](Competitive-analysis.md).

****# | Code | Assumption in Project2.md | Question for each tool |
|---|---|---|
| B1 | Planners calculate the route once, at departure, and do not follow the user during the trip | Does it follow the trip after departure and notice that a connection is at risk? |
| B2 | Real-time information is split between operators and apps | Does it show real-time delays for all the operators of the trip (ATM and Trenord) in one place? |
| B3 | Delay notifications describe the single service, not the consequence for the user's trip | When a leg is late, does it tell the user what this means for the next connection and for the arrival time? |
| B4 | The alternatives are not offered: the user has to start a new search | Does it propose an alternative by itself, from where the user is, before the connection is missed? |****

# Summary
The analysis compares each tool against the four "Why now" assumptions in Project2.md:

## Route calculated once, trip not followed: looks partly confirmed.
The three aggregators have a mode that follows the trip, but the user has to start it, and it seems to follow the position of the user more than the delay of the next service. The two operator apps and Treninoo do not follow a trip at all: at most they follow a train.
## Real-time information split: looks partly confirmed.
Google Maps, Moovit and Citymapper cover the whole trip, but the most reliable delay data stay in the ATM and Trenord apps, each for its own network only. Treninoo adds one more place to look, for trains only.
## Notifications about the service, not the consequence: looks confirmed.
All six tools seem to say that a train or a line is late. None seems to say "you will miss your metro".
## Alternatives not offered: looks confirmed for five of the six.
Citymapper's "Go" mode is the closest to proposing a new route during the trip; in the other five the user has to search again.



## The six tools

| Tool | Type | Who makes it | Coverage for a Milan commuter |
|---|---|---|---|
| Google Maps | General map app with a transit planner | Google | All modes and operators, as far as the operators publish their data |
| Moovit | Public transport planner | Moovit (Mobileye / Intel group) | All public transport operators in the Milan area |
| Citymapper | Urban multimodal planner | Citymapper (owned by Via) | Milan area, public transport plus shared bikes, scooters and taxis |
| ATM Milano | Official operator app | ATM | ATM network: metro, tram, bus. Suburban rail only in part *(to verify)* |
| Trenord | Official operator app | Trenord | Regional and suburban trains in Lombardy only |
| Treninoo | Independent train tracker, free and open source | Samuele Besoli (independent developer) | Trains across Italy, Italo included. No metro, tram or bus. Coverage of Trenord suburban lines *(to verify)* |

Three groups appear: three **aggregators** (Google Maps, Moovit, Citymapper) that know the whole trip, two **operator apps** (ATM Milano, Trenord) that know the delay first but only for their own network, and one **independent train tracker** (Treninoo) that does not own the data or sell tickets, and whose aim is to show the status of a train faster than the other train apps. The delay and the trip are known by different tools.

## Comparison against the assumptions

| Tool | B1 — follows the trip | B2 — real time in one place | B3 — consequence for the trip | B4 — offers an alternative |
|---|---|---|---|---|
| Google Maps | Partial. Step-by-step transit guidance with alerts to get off, if the user starts it. Not known if it watches the next connection *(to verify)* | Partial. Real-time departures depend on the feed of each operator; Trenord delays may be missing or late *(to verify)* | Weak. Delay shown on the single departure; the arrival time may update, but no message about the missed connection *(to verify)* | No. The user has to search again after a missed connection *(to verify)* |
| Moovit | Partial. "Live Directions" follows the trip with get-off alerts, if the user starts it *(to verify)* | Partial to good. Real-time arrivals and service alerts for several operators, plus reports from users *(to verify for Trenord)* | Weak. Alerts are about lines, not about this trip and this connection *(to verify)* | No. Re-planning is started by the user *(to verify)* |
| Citymapper | Best of the six. "Go" mode follows the trip leg by leg and updates the arrival time *(to verify)* | Partial to good. Real-time departures and disruption notices in the route results *(to verify for Trenord)* | Partial. In "Go" mode the arrival time changes; not known if it says that the connection is lost *(to verify)* | Partial. "Go" mode can suggest a new route when the user is off plan or late *(to verify how it reacts to a delayed train, and if before or after the missed connection)* |
| ATM Milano | No. Planner gives a route at departure; nothing follows the trip | Only ATM. Waiting times at stops and line status; no train delays | No. Disruption news is a list about lines, separate from the planned trip | No. The user reads the news and searches again |
| Trenord | No. It follows a train, not a trip | Only Trenord. Real-time train status and delay, notifications on chosen trains or lines | No. It says how late the train is; it does not know the next leg of the user | No. No alternative with metro, bus or tram |
| Treninoo | No. It follows a train, saved as a favourite or searched by its number, not a trip | Only trains. Real-time delay and platform, station departures and arrivals; no metro, tram or bus *(to verify for Trenord lines)* | No. It shows the delay of the train. Its search for solutions shows trips with more than one train and the waiting time between them, but it is not known if a live delay is linked to that change *(to verify)* | No. The user can search solutions again, but only by train |

Across the six tools, the moment of the delay is handled in pieces. The operator app and the train tracker know the delay but not the trip; the aggregator knows the trip but may get the delay late; and where a trip is followed, it is because the user started a navigation mode, which a commuter on their usual route may not do *(to check in the interviews)*.

## Tool by tool

### Google Maps

- **Strengths:** already on almost every phone; one planner for the whole trip; real-time departures where the operator publishes them; transit guidance with get-off alerts; easy to search again from the current position.
- **Weaknesses:** the quality of delay data depends on what each operator publishes; the route is calculated at departure; a delay is shown on the departure, not as a risk for the connection; the alternative is a new search made by the user.
- **In the moment of the delay:** the user sees that the train is late only if they open the app and look; what to do next is up to them.
- **For the commuter in Project2.md:** good for searching a new route quickly, but it does not tell them that they need one.

### Moovit

- **Strengths:** built only for public transport; wide coverage of local operators; real-time arrivals, service alerts and user reports; Live Directions with get-off alerts; favourite lines with notifications.
- **Weaknesses:** advertising in the free version; alerts are about lines, not about the effect on *this* trip and *this* connection; re-planning is manual.
- **In the moment of the delay:** an alert on a favourite line can arrive in time, but it is general, and the user has to work out if it touches their connection.
- **For the commuter in Project2.md:** it tells them something is wrong, but they still have to understand the consequence and find the alternative.

### Citymapper

- **Strengths:** "Go" mode follows the trip leg by leg, updates the arrival time and can suggest a new route; includes shared bikes, scooters and taxis as part of a mixed route, useful as a plan B; detailed guidance (where to board, which exit).
- **Weaknesses:** designed for moving inside the city, so coverage and real-time data for trains from the hinterland need checking; "Go" mode has to be started for every trip; it is described as reacting when the user is off plan or late, and it is not known if it reacts when the train is late and the user is still on plan.
- **In the moment of the delay:** the only tool where the app, not the user, may take the first step *(to verify)*.
- **For the commuter in Project2.md:** the closest existing tool to the design challenge, and the main reference to study.

### ATM Milano

- **Strengths:** official source for metro, tram and bus; waiting times at stops; line status; tickets and season passes in the same app.
- **Weaknesses:** limited to the ATM network, so the train leg of the commute is missing or incomplete; disruption news is a list the user has to read and interpret; no link between a disruption and a planned trip.
- **In the moment of the delay:** useful to check when the next metro or bus leaves, once the user already knows they have missed the first one.
- **For the commuter in Project2.md:** it covers the connection, not the leg where the delay usually starts.

### Trenord

- **Strengths:** official source for train delays, cancellations and platform; notifications on chosen trains or lines; tickets and passes.
- **Weaknesses:** limited to trains; when the train is late the app stops at the information and gives no alternative with metro, bus or tram; nothing links the delay to the next connection.
- **In the moment of the delay:** probably the first place where the user learns about the delay, and the earliest.
- **For the commuter in Project2.md:** the place where the problem in the success scenario starts, and where it is left unsolved.

### Treninoo

- **Strengths:** made to be fast and simple, as an answer to train apps that the developer found slow; train status by train number; favourite trains, so the usual train is one tap away; real-time delays and departure and arrival platforms; station departures and arrivals; search for solutions between two stations, including trips with more than one train; covers Italo as well; notices about strikes; free and open source.
- **Weaknesses:** trains only, so the metro, tram or bus leg of the commute is missing; it follows a train, not the user's trip; the store listing does not mention notifications about delays, so the user probably has to open the app to see one *(to verify)*; no alternative with other means of transport; where its data come from, and how fresh they are compared with the Trenord app, is not stated *(to verify)*.
- **In the moment of the delay:** a quick way to check how late the usual train is and from which platform it leaves, if the user thinks of opening it.
- **For the commuter in Project2.md:** it shortens the step "is my train late?", but leaves the two steps that follow, "will I miss my connection?" and "what do I do now?", to the user.

## What this means for the project

1. **B1 looks partly confirmed.** The aggregators can follow a trip, but only when the user starts a navigation mode, and they seem to follow where the user is more than whether the next connection is still possible. **The interviews should check if commuters start these modes on a trip they know by heart.**

2. **B2 looks partly confirmed.** The aggregators bring operators together, but the most reliable delay data stay in the operator apps. A commuter with a train + metro trip probably uses at least two apps to understand a delay. **The interviews should check how many, and in which order.**

3. **B3 looks confirmed.** In all six tools the delay is information about a train or a line. The step from "train 10 minutes late" to "I will miss the metro" is made by the user. Citymapper's updated arrival time is the nearest thing to a consequence.

4. **B4 looks confirmed for five tools out of six.** Only Citymapper may suggest a new route by itself. Treninoo shows the same pattern from another side: an app built to fix slow train apps makes the delay faster to read, not easier to act on. **No tool seems to warn the user *before* the connection is missed and propose an alternative for the rest of the trip. This is the gap described in the success scenario.**

# **Opportunity.**
**The space that none of the six tools covers is the link between the delay and the trip: knowing the user's usual trip without asking them to start a navigation, reading the delay from the operator that has it first, telling the user in time that their connection is at risk, and putting the alternative in the same message. This matches the design challenge in [Project2.md](../../Project2.md).**

# **Risks to keep in mind.**
- The aggregators already have the users and the data; a new feature from Google Maps or Citymapper could close part of the gap.
- The solution depends on real-time data from ATM and Trenord. If the delay data arrive late or are wrong, the warning arrives late or is wrong too.
- A wrong warning has a cost: if the app says "change route" and the connection was still possible, the user loses trust quickly.
- Commuters know their route well and may already have their own "plan B", so the value has to be clear in the few minutes when something goes wrong.
- Following the trip without a navigation mode means knowing where the user is and when they travel, which raises questions of battery and privacy.

## To verify in the hands-on review

- [ ] For each aggregator: are Trenord delays shown in real time on the scenario trip, and how long after the Trenord app?
- [ ] For each aggregator: does the mode that follows the trip need to be started by the user every time?
- [ ] For each tool: what happens on screen when a leg is delayed and the connection is at risk, before it is missed?
- [ ] For each tool: what does the delay notification say, word by word? Does it mention the connection or the arrival time?
- [ ] For each tool: after the connection is missed, does an alternative appear by itself or does the user have to search?
- [ ] Citymapper "Go" mode: does it react to a delayed train when the user is still on plan?
- [ ] Does the ATM Milano planner include the suburban train lines?
- [ ] Treninoo: does it show the trains of the scenario trip (Trenord suburban and regional lines), and is the delay the same as in the Trenord app and on the station display?
- [ ] Treninoo: does it send a notification when a favourite train is late, or does the user have to open the app?
- [ ] Treninoo: in a solution with more than one train, does a live delay change the waiting time shown for the change?
- [ ] How many apps and how many taps are needed to get from "my train is late" to "this is my new route"?

After the review, replace each *(to verify)* with what was observed and update the four conclusions above.

## Sources for Treninoo

- [Treninoo - Ritardi e binari, App Store](https://apps.apple.com/us/app/treninoo-ritardi-e-binari/id1574219058)
- [Treninoo - Ritardi e binari, Google Play](https://play.google.com/store/apps/details?id=it.samuelebesoli.treninoo&hl=en_US)
- [c0c4i/treninoo, GitHub repository](https://github.com/c0c4i/treninoo)
