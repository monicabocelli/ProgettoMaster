---
name: sdd-scaffolding
description: Runs the Scaffolding phase of a Spec Driven Design project (a folder with PROJECT.md and spec/spec.md). It writes AGENTS.md as the project map, generates a greybox prototype in plain HTML, CSS and JavaScript web components with mock data for every state in the spec, and evaluates it against the spec units. Use it whenever a student in such a project wants to build, generate or start coding the prototype, or asks whether the prototype matches the spec. Prefer it over generic frontend skills there.
---

# Scaffolding

## Purpose

Build the structural groundwork that lets the prototype grow without collapsing every time something changes. The prototype tells what the product does; it does not yet have a face.

Central principle: a well-structured prototype is not an early production system; it is a flexible environment for exploring and evaluating interaction decisions.

Structure has a real cost. One `index.html` with markup, style and logic mixed together forces the model to read everything for every change: more time, less precision, more tokens. Separate files, and better still web components, mean a change to one element touches one file. A web component is the code equivalent of a Figma component: self-contained, reusable, and every instance updates when it changes.

## Preconditions

- Specification is `approved` in `PROJECT.md`. If not, stop and send the student to `design-project`.
- `spec/spec.md` exists with `SU-xx` units.
- Set the Scaffolding row to `in progress`.

## Steps

1. **Environment questions — the student's part.** Ask: web or mobile? If mobile, which platform the prototype follows (iOS or Android) and the reference device. Is there a developer to check conventions with? Record the answers.
2. **Write the map.** Run step 1 of `references/scaffold-steps.md` to draft `AGENTS.md` from `references/agents-md-template.md`: the folder tree, the component list with kebab-case tag names and the `SU-xx` units each implements, the rules, and the mobile environment section only if needed. Do not write any code yet.
3. **Decide the split — the student's part.** Go through every `[open]` component question with the student (one component or two?). A component with no unit is deleted; a unit with no component is a gap to resolve now.
4. **Developer check (optional).** If a developer will receive the work, suggest the student asks them about conventions worth reusing. Keep the boundary: the goal is to verify UX and UI, not to decide the production architecture.
5. **Commit or save.** With git, commit before generating. In the Claude app, ask the student to keep a copy of the current files.
6. **Generate the scaffold.** Run step 2: mock data for every condition the spec names, a `?state=` URL switch, one component per file with a header listing its `SU-xx` IDs, greybox tokens only. Where the spec says `unspecified`, show a visible `UNSPECIFIED` placeholder; where a unit cannot be built as written, leave `TODO SU-xx` and list it.
7. **Click through — the student's part.** Ask the student to open the prototype and walk every state with their own hands before you evaluate anything. Ask what they noticed.
8. **Evaluate.** Run step 3 and save `reviews/scaffold-eval.md`: one row per finding, typed and marked `[breaks]`, `[gap]` or `[note]`. Do not repair while evaluating.
9. **Fix and loop back.** The student chooses which `[breaks]` findings to fix now. Findings where the spec itself is ambiguous or contradictory go to "Loops back" in `PROJECT.md` and to `sdd-specification`, not into the code.
10. **Gate.** Run the done-checklist, set the row to `awaiting review`, show the coverage (units implemented, states reachable, units not implemented) and ask the student to review and approve. Stop. On approval, set it to `approved` with the date.

## Outputs

- `AGENTS.md` — the project map, read at the start of every session.
- `index.html` — composition only: component tags in order.
- `components/` — one web component per file, each with a `SU-xx` header.
- `styles/tokens.css` — greybox values: greys, one system font, a spacing scale.
- `data/` — mock JSON, one file per data source, every spec condition as a data case.
- `reviews/scaffold-eval.md` — the evaluation against the spec.

## Done-checklist

- [ ] `AGENTS.md` lists the structure, every component with its units, the rules and, if mobile, the environment.
- [ ] Every component file names the spec units it implements; every unit is claimed by a component or listed as a gap.
- [ ] Every condition in the spec is reachable through the state switch.
- [ ] No framework, no build step; the prototype opens in a browser.
- [ ] No colour, imagery or polish beyond greybox.
- [ ] The student clicked through every state before the evaluation.
- [ ] Every `[breaks]` finding is fixed or consciously deferred; spec problems are recorded as loops back.
- [ ] The student explicitly approved the phase.

## Next skill

`sdd-direction` — decide what the product will look and feel like, and write `DESIGN.md`.
