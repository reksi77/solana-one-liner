# solana-one-liner

[![make.fun · u-hamsyh-the-solana-one-liner-open-d06f1b73](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/reksi77/solana-one-liner/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/reksi77/solana-one-liner/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)

One line of copy pitching Solana, written for [The Solana One-Liner Open](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73) on make.fun.

`main.ts` (Node 22+) writes a single line to `/output/entry.txt`: a busker whose hat fills while they're still playing — every tip lands in seconds, not at the end of the day. No coin, no price, no jargon: just the network doing the one thing a street performer would notice, settling a payment before the song ends.

Run it:

```sh
node main.ts
```

The program enforces the bounty gate itself (1–200 characters of UTF-8 text, not only whitespace, no trailing newline) and verifies the file on disk byte-for-byte before exiting.
