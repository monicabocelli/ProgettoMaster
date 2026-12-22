# The three refinement paths

Choose per fix. The decision is not ideological (AI or manual) but practical: which path reaches the right result most efficiently, with the least risk of introducing inconsistencies elsewhere.

## Path 1 — Keep talking to the agent

The prototype is refined through prompts that describe precisely what is wrong and what should replace it. Fast for anyone who can put a visual judgement into words; a real limit for anyone who can feel the problem but cannot yet argue for it.

- Best for: a pattern that repeats across many files.
- For a larger visual change, give the agent a reference image and ask it to follow it exactly. For small adjustments, describe the result you want in words.

## Path 2 — Figma

The code prototype is imported into a Figma file with editable layers, refined with the tools designers know, and the changes are sent back to the code through the Figma MCP server.

- Best for: the detail you need to see and move.
- Needs Figma and its MCP connection; not available in every setup.
- The round trip consumes many tokens: use it at the end, when only the final visual details are left.
- After the round trip, check that the changes reached the code correctly.

## Path 3 — Edit the code directly

A CSS file is within reach even for someone who has never written code. Direct edits cost no tokens and are often the most precise option.

- Best for: a single value — one spacing, one token, one radius.
- Change the token in `styles/tokens.css` when the value is systemic; change the component's own style only when the fix belongs to that component.
- Record it in `CHANGELOG.md` as "by hand", so the next prompt does not undo it.

This path is also how the gap between designing and understanding how a product is built closes, one edit at a time.
