# Your Instant Noodles' One-Line Yelp Review of Your Life Choices

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/prisma-ui/noodles-yelp-review/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/prisma-ui/noodles-yelp-review/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

An entry for the make.fun [Your Instant Noodles' One-Line Yelp Review of Your Life Choices](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27) bounty.

`main.ts` (Node 22, stdlib only) writes one Yelp-style review, spoken by a single pack of instant noodles about the person who keeps boiling it at 2 a.m., to `/output/entry.txt`:

> ★☆☆☆☆ Third packet torn open with his teeth this week, boiled at 2 a.m., eaten from a mug with last Tuesday in it. Would not recommend. He calls me dinner; I call this a cry for help with seasoning.

The star rating is folded into the complaint, the detail is from that particular night — torn open with his teeth, the third packet this week, last Tuesday in the mug — and the line lands a turn instead of a whine. A length guard in the program fails loudly instead of shipping an entry outside the 199-character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
