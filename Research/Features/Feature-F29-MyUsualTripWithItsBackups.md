# F29 · My usual trip, set once, with its backups

| Field | Value |
|---|---|
| Feature | F29 · My usual trip, set once, with its backups |
| Strength | [strong] |
| List | Main list, added at your request as a new feature |
| Touchpoints | [#1](../Touchpoint.md#q1), [#22](../Touchpoint.md#q22), [#25](../Touchpoint.md#q25), [#30](../Touchpoint.md#q30) |
| User story | [Story-F29-MyUsualTripWithItsBackups.md](../UserStories/Story-F29-MyUsualTripWithItsBackups.md) |
| Specification | [Spec-F29-SettingMyUsualTrip.md](../Specifications/Spec-F29-SettingMyUsualTrip.md) |
| Source file | [Features.md](../Features.md) |

## What it does

Knows the commuter's usual trip, days and hours in both directions, and the backups they already know; tells them only what touches that trip, with the backup, when a train is late or cancelled or a connection is lost.

## Evidence

- [C2](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md): "a tool that knows the usual time of the trip and speaks first"
- [C4](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md): "For a commuter with a known second route, the search is not the problem. The problem is knowing in time"

## Notes on the evidence

- **F29 was added at your request as a new feature.** It brings together what C2 asks for (a service that knows the usual trip and hours and speaks first) and what C4 does alone (a backup known in advance, chosen too late). It overlaps F1, F2, F3 and F4; its specification lists the overlap.
