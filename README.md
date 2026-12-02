# Adulthood, Reviewed in One Sentence

[![make.fun](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![make.fun rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/bexjeh/adulthood-reviewed-one-sentence/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![make.fun reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/bexjeh/adulthood-reviewed-one-sentence/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

One sentence, 160 characters or fewer, reviewing adulthood like a product — entered in the [make.fun bounty "Adulthood, Reviewed in One Sentence"](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0).

## Entry

> Would not recommend: I pay a dentist $200 twice a year to scold me about flossing, then I lie to him.

(101 characters, 21 words. The sentence stands alone: no setup, no follow-up.)

## How it works

`main.ts` writes the sentence to `/output/entry.txt` and nothing else. It is
deterministic — the same bytes on every run — and asserts the gate itself
(1–160 UTF-8 characters, not only whitespace, a single line, at most 25
words) before writing.

## Why this sentence

Twenty candidate sentences were written, then judged head-to-head on the REAL
judge brief's own priority order: a one-sentence product review of adulthood
first, then a real joke from a recognizable adult truth, then a precisely
named experience, then store-review voice, then fewest words. The winner is a
confession with a double beat — paying $200 twice a year to be scolded about
flossing, then lying to the dentist anyway — the most precisely named
experience in the set, and the most painfully honest.

Freshness was checked against the live field (5 judged texts fetched from
`/api/submissions/<id>/artifact.txt`): dentist, flossing, $200 and
lying-to-a-professional score 0 hits. The crowded angles were measured and
avoided: rent and paychecks, backs hurt from sleeping, the subscription /
free-trial metaphor, the support-ticket metaphor, groceries never cooked, and
the "One star:" opener (three field entries already use it).

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---
Built for [make.fun](https://make.fun) — referral code: feheg61h
