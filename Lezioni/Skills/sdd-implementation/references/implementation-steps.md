# Implementation steps

## Step 1 — Fill the tokens

Read `AGENTS.md`, `DESIGN.md` (the only source of style values) and `styles/tokens.css`. Rewrite `styles/tokens.css` only.

1. **Raw values** — add the values `DESIGN.md` defines, grouped: colours, font families, type scale, spacing scale, radius, durations and easing. Name them by what they are (`--red-600`, `--space-4`).
2. **Roles** — keep every existing token name from the greybox file and point it to a raw value (`--color-delay: var(--red-600)`). Components use only role tokens.
3. **Missing roles** — a role `DESIGN.md` defines with no token yet: add it, marked `/* NEW */`.
4. **Gaps** — where `DESIGN.md` says `VALUE TO DECIDE` or gives no value: keep the grey value and add `/* TO DECIDE — §n */`.

Rules: change `tokens.css` only; every value from `DESIGN.md`, not even a "sensible default" of your own; next to each role token, a comment naming its section (`/* §1 Palette */`); plain CSS custom properties on `:root`.

Report: a table `token | old value | new value | DESIGN.md section`; every NEW and TO DECIDE; any rule you could not express as a token, and why.

Why: tokens are the foundation. If they are right, every component starts right; if they are wrong, you fix them in one place. Keeping the greybox names means no component has to change tonight.

## Step 2 — Style components and a screen

### Prompt A — one base component

Context: `AGENTS.md`, `DESIGN.md`, `styles/tokens.css` (read-only now).

Style one component only. Name the `DESIGN.md` sections that apply (for example §1 Palette for its state colours, §2 Typography for its label, §4 Interaction for its transitions). Style every state the component has. Tokens only; if a value has no token, stop and say so. Do not change markup or logic.

Report: every token used and for which property; every state styled; anything in `DESIGN.md` that was unclear for this component.

### Prompt B — one screen

Context: `AGENTS.md`, `DESIGN.md`, `tokens.css`, and the styled base components (read-only).

Compose one screen, applying §0 Direction (the principle about what is read first), §2 Typography (hierarchy on this screen) and §3 Spacing and density. Change only the screen's layout CSS: order, spacing between components, alignment, white space. Do not restyle components here; if one looks wrong in context, report it and what you would change, without changing it. Markup changes only if the layout is impossible without them: ask first. Check the screen in every mock-data state.

Report: what changed, file by file; which states look different and how; components that look wrong in context.

## Step 3 — Evaluate, correct, record

Context: `AGENTS.md`, `DESIGN.md`, `tokens.css`, the styled components and the screen. Do not change any file while evaluating.

Check three levels:

1. **The rule** — does each styled component follow the `DESIGN.md` sections that apply to it?
2. **The system** — do the components match each other? Raw hex or px values outside `tokens.css`, values between the steps of a scale, different radii, different durations.
3. **The states** — in every mock-data state, does the style still follow `DESIGN.md`?

One row per gap:

| where (file, component, state) | what it is now (property and value) | what DESIGN.md says (value or token) | section | fix by (prompt / hand) |

Rules: only gaps you can point to in the code and in `DESIGN.md`; no "could look more modern"; anything `DESIGN.md` is unclear or silent about goes to a separate list, "rule missing or unclear", undecided.

Then, for the rows the student marked "by prompt": fix only those, tokens only, only the files named; re-check them and say which are still open.

Why: a model that finds and fixes in the same step decides which gaps are real. Separating the two keeps the judgement with the student. "The badge looks off" is a guess; "`delay-badge`, cancelled, background #D32F2F, should be `--color-cancelled`, §1" is a fix.
