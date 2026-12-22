# Spec verification checklist

Save as `test/spec-checklist.md`. The specification used as a validation checklist: one row per unit.

ASSUMPTION: the course asks for "a specification-verification checklist" without fixing its columns; this format is chosen for these skills.

| Unit | Expected (response and conditions, from the spec) | Status | Where it shows (file, state) | Note |
|---|---|---|---|---|
| SU-01 | | done / partial / missing | `components/…` · `?state=…` | |

Rules:

- Check behaviour, not looks: the unit's response, every condition, every state change.
- Every status names the file or state that shows it.
- A difference is resolved with the student, one of two ways: change the code (record it in `CHANGELOG.md`), or record a loop back to the spec in `PROJECT.md`.
- Use AI to suggest scenarios that exercise edge cases the spec names but the mock data does not reach. List them; do not add behaviour.
