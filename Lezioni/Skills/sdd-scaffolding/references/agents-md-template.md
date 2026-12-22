# AGENTS.md template

`AGENTS.md` at the project root tells every future session, the student's and the model's, where things live, how they are named and what is not allowed. It is read at the start of every session, so every line must earn its place. If the student's tool reads `CLAUDE.md` instead, keep `AGENTS.md` as the source and add a one-line `CLAUDE.md` that points to it.

```markdown
# AGENTS.md — <project>

Read this file, `spec/spec.md` and (from Direction on) `DESIGN.md` before any change.

## Structure

- `index.html` — composition only: component tags in order, no logic, no style
- `components/` — one file per component, named after its tag
- `styles/tokens.css` — global variables; greybox values until Direction
- `data/` — mock JSON, one file per data source
- `spec/` — the specification, next to the code it describes

## Components

| Tag | Implements | Notes |
|---|---|---|
| `<departure-board>` | SU-01, SU-02 | |
| `<delay-badge>` | SU-03 | [open] one component or two? |

## Rules

- Plain HTML, CSS and JavaScript. No framework, no build step, nothing to install; the project opens in a browser.
- One component per file. No inline styles. No data hard-coded inside components.
- Every component starts with a header comment listing the spec unit IDs it implements.
- Mock data covers every condition the spec names, reachable through `?state=<name>`.
- No style beyond greybox until Direction. From Direction on, read `DESIGN.md` before any style change and use tokens only.
- Commit before every generation step.

## States

<List of ?state= values and the spec conditions they exercise.>

## Environment (mobile only)

- Reference device and size (e.g. 390 × 844), safe areas, notch, home indicator.
- Touch: tap targets of at least 44 pt, no hover; what each gesture does (swipe back, pull to refresh, long press).
- Navigation: tab bar, stacks, sheets; back behaviour — the prototype follows <iOS | Android>.
```

Simulate mobile with web technologies: native Swift or Kotlin brings compile times, simulators and a slower cycle that rarely pays off at this stage.
