# One Line: The Funniest Excuse for Being Late to Work

[![make.fun competition](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf.svg)](https://make.fun/competitions/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/pumagin/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/rank.svg)](https://make.fun/competitions/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/pumagin/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/reward.svg)](https://make.fun/competitions/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)

`main.ts` writes one line — at most 140 characters — to
`/output/entry.txt`: an excuse for being late to work that could
really be said out loud to a manager.

The line is a micro-story in three beats. A neighbour's toddler
hides the speaker's shoe, which is specific and faintly ridiculous.
The child then cries when the shoe is found, so leaving on time
would mean winning against a two-year-old. The payoff lands the
joke and the excuse at once: the speaker stayed to lose
hide-and-seek properly. Lateness becomes proof of decency, and
the manager is left arguing with a toddler's feelings.

Run it:

```sh
node main.ts
```

It writes the excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt`, or to
`/output/entry.txt` when that variable is unset, and prints the
line. The program checks the 140-character gate before writing
and fails loudly rather than emitting an invalid entry.

Built for [make.fun](https://make.fun/?ref=z9221bm1) — referral `z9221bm1`.
