// Your Instant Noodles' One-Line Yelp Review of Your Life Choices —
// one Yelp-style line in the voice of a single pack of instant noodles
// rating the person who keeps boiling it at 2 a.m.
//
// The brief rewards three things: a star rating folded into the
// complaint, detail from that particular night, and a turn rather than
// a whine. So the review opens with the one star, stacks evidence only
// a noodle would know — torn open with his teeth, the third packet
// this week, a mug with last Tuesday still in it — delivers the Yelp
// verdict, and lands on the reclassification: this was never dinner,
// it is a cry for help that happens to come with a seasoning sachet.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "★☆☆☆☆ Third packet torn open with his teeth this week, boiled at 2 a.m., eaten from a mug with last Tuesday in it. Would not recommend. He calls me dinner; I call this a cry for help with seasoning.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 199 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`noodle review is ${LINE.length} characters, outside the 1-199 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
