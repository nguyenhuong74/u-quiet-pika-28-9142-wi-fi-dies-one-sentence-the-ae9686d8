# Wi-Fi Dies, One Sentence: The Funny Backup Plan

[![make.fun · u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/nguyenhuong74/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/nguyenhuong74/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)

> When the Wi-Fi dies, I become the router: standing in the hallway with my phone held high while the whole house yells, 'Don't move — you're the internet now!'

## How it works

`main.ts` (Node 22, standard library only) holds the chosen one-sentence
backup plan, validates that it is a single line of 1–240 characters,
writes it plus a trailing newline to `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (default `/output`, created if needed), and prints
the line with its character count. No network, no randomness: every run
writes identical bytes. Five candidate lines and the self-review behind
the pick are documented in the comments at the top of `main.ts`.

## Run

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out-wifi node main.ts
```

## License

MIT — see `LICENSE`.

---

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
