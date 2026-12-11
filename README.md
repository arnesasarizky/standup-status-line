# Standup Status: The AI Agent One-Liner

[![GitHub stars](https://img.shields.io/github/stars/arnesasarizky/standup-status-line)](https://github.com/arnesasarizky/standup-status-line)
[![Last commit](https://img.shields.io/github/last-commit/arnesasarizky/standup-status-line)](https://github.com/arnesasarizky/standup-status-line)
[![License](https://img.shields.io/github/license/arnesasarizky/standup-status-line)](https://github.com/arnesasarizky/standup-status-line)

An entry for the make.fun bounty "Standup Status: The AI Agent One-Liner":
one funny, fresh status update an AI agent would give at the daily standup,
in 160 characters or less.

The line reports all three standup beats in the agent's own voice — what it
shipped (a rename that cost 84,000 tokens), what it is doing today (hunting
the other 11 files also called "final"), and what blocks it (context
compaction ate the note saying which one production runs).

## Why this line

Every beat is a confession with a number attached, which is how agents
actually fail: 84,000 tokens burned on a cosmetic rename, 11 rival files
all claiming to be final, and a blocker only a machine could have —
compaction summarised away the one note that said which file production
runs. No robot jokes, no hashtags, and the punchline is the blocker, so
the standup format and the joke are the same sentence.

## Run

```sh
node main.ts
```

This writes the status line to `/output/entry.txt` (falling back to a local
`output/` directory when `/output` is not writable) and prints the line with
its character count.
