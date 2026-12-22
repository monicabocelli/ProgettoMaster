# Scaffolding steps

## Step 1 — Write the map

Input: `spec/spec.md`. Do not write any code yet.

1. Structure: the folder tree, one line per entry explaining its job.
2. Components: one per piece of interface, with a kebab-case tag name and the spec units each will implement.
3. Rules, as short imperatives (see `agents-md-template.md`).
4. Environment, only if the product is a mobile app.

Rules: short and scannable; mark ambiguous splits `[open]`; every component names at least one unit (a component without a unit is deleted, a unit without a component is a gap); no framework, library or backend decision appears in the file.

Report: coverage (every unit and the component that will implement it); counts of components, units covered, units without a component, `[open]` choices.

## Step 2 — Generate the scaffold

Input: `AGENTS.md` (binding — if a request contradicts it, stop and say so) and `spec/`.

1. **Data:** in `data/`, one mock JSON file per data source. Every condition the spec names becomes a data case, not just the happy path.
2. **State switch:** a URL parameter (`?state=<name>`) loads the matching data case, so every edge case is one click away. List the states in a comment in `index.html` and in `AGENTS.md`.
3. **Components:** in `components/`, one file per component in `AGENTS.md`: markup, behaviour and component-scoped style together. Attributes carry the variations (`<delay-badge status="delayed" minutes="12">`). Every file opens with a header comment naming its `SU-xx` units.
4. **Behaviour:** implement each unit's logic — actor, action, response, conditions, state changes — as written.
5. **Page:** `index.html` composes the components in order: tags only.
6. **Tokens:** `styles/tokens.css` with greybox values only.

Rules:

- Plain web; it opens by double-clicking `index.html` or through a simple local server.
- Logic, not looks: greybox on purpose.
- The spec is the scope: nothing it does not name. Where it says `unspecified`, show a visible `UNSPECIFIED` placeholder.
- Components never hold data; they draw whatever the data says.
- If a unit cannot be implemented as written, do not guess: list it and leave `TODO SU-xx` in the code.

Report: the file tree; coverage (each unit, its component, the states that exercise it); units not implemented and why; counts.

## Step 3 — Evaluate against the spec

Input: `spec/`, the scaffold and `AGENTS.md`. Run it after the student has clicked through. The model walks the code against the spec; the student walks the interface.

1. For each unit: is it implemented (and does the code do it)? Does the response happen as written, in order? Is every condition reachable and correct? Is the state afterwards what the unit says?
2. Check the structure against `AGENTS.md`: one component per file, no inline styles, no data inside components, no framework, unit IDs in every header.
3. Save `reviews/scaffold-eval.md`:

| unit | component | what's wrong | type | severity |

Type: missing / incorrect / unreachable / untraced / structure. Severity: `[breaks]` the logic fails, `[gap]` incomplete or unreachable, `[note]` worth knowing.

Rules: the spec is the reference, not taste (greybox is expected); every finding names the file and line or the state where it shows; do not repair; a component naming no unit, or a unit no component claims, is the first finding.

Report: the `[breaks]` short list; the units where the spec itself is the problem (these go back to the spec); counts by type and severity.
