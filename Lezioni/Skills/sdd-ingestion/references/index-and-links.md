# Index and links — turning files into a base

Two passes, run after each batch of new notes.

## Pass 1 — the index

Build `research/index.md`, the map of the base. If a file is not listed here, it does not exist as far as the knowledge base is concerned.

1. Read every `.md` file in `research/`: plan, notes, transcripts.
2. From each frontmatter take: activity, status, confidence, grade, date.
3. List every file, grouped by folder, one line each:
   `- \`<file>\` — <one-line description> — **<status>** · <grade> · <confidence> confidence`
4. Add a section "Scheduled — not yet collected" with the planned activities from `plan.md` that have no note yet.

Rules: drafts and needs-review notes keep their status, visibly. A file with no frontmatter is listed as `status: unknown` and reported. A field that is missing is written `unknown`, never guessed. Do not list `index.md` itself.

## Pass 2 — the connections

1. Read `plan.md` first: its tag list is the vocabulary.
2. In each note's `related` field, link every other note that shares material evidence with it: the same moment, the same person, the same fact. Not notes that merely use the same words.
3. Unify tags: replace near-synonyms with the plan's term and report every replacement.
4. **Contradictions:** where two notes disagree on a fact, tag both `contradiction` and add one line in each note's `## Signals` naming the conflict. Keep both versions; never delete either side.
5. Never edit transcripts. Notes link to the transcript they derive from, never the reverse.
6. No new tags. A real connection with no vocabulary term is reported to the student, who decides.

## The two-click test

From any note chosen at random, the path to `plan.md` must be at most two links. Report any note that fails instead of adding a shortcut link with no evidence behind it.

## Report

Every contradiction found, every tag replaced, every vocabulary gap. The report is the real output of this pass.
