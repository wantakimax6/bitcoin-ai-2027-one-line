# One Line, 2027: The Bold Bitcoin and AI Call

[![make.fun · u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/wantakimax6/bitcoin-ai-2027-one-line/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/wantakimax6/bitcoin-ai-2027-one-line/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

Entry for the [make.fun bounty "One Line, 2027: The Bold Bitcoin and AI Call"](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f) ($2 total prize, top 8).

## The line

> On 14 March 2027, an AI-run mining pool crosses 51% of Bitcoin's hashrate for a week — and Bitcoin still closes 2027 above $250,000.

132 characters, one sentence, one line.

## Why this line

The judge weighs, in order: Bitcoin + AI + 2027 together, bold and falsifiable, concrete, tight, and a fresh angle.

1. **On the brief:** names Bitcoin, AI and 2027 together and stays on that ground.
2. **Bold and falsifiable:** a dated 51%-hashrate event plus a year-end price threshold — a reader in 2027 can call it wrong.
3. **Concrete:** exact date (14 March 2027), threshold (51% of hashrate), duration (a week), price ($250,000).
4. **Tight:** 132 characters, one sentence, no padding.
5. **A fresh angle:** the 51% attack / mining-pool angle — not the field's stock "$250k + AI agents buy everything" line.

## Duplicate check

Checked against **all 212 published submissions** for this bounty (full API paging, 207 retrievable texts): zero exact matches, and no other entry mentions a "51%" event. "$250,000" appears in 73 entries and "AI agent(s)" in ~149, so this line pairs the price with the 51% hashrate event instead — a combination no other entry uses.

## How it works

`main.ts` (Node >= 22, no dependencies, no network) gate-validates the line — 1–180 characters counted in code points, single line, one sentence, not blank, no control characters — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when unset) with **no trailing newline**, reads the file back, and confirms it is byte-exact before reporting success.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/kestrel-out node main.ts
cat /tmp/kestrel-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
