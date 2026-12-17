import { mkdirSync, writeFileSync } from 'node:fs';

// One reusable fill-in cold-email subject-line formula plus one filled
// example, 29 words in total (brief: fewer than 40). The formula has four
// obvious slots — recipient name, an observed friction, a peer, and that
// peer's quantified result — so a cold-outreach team can refill it for a
// different recipient or offer without rewriting. The example follows the
// formula exactly: a checkable observation about the recipient's checkout,
// a peer's measured outcome in the same domain, and a low-pressure
// question instead of a promise, which is what makes a busy stranger open
// rather than delete.
const entry =
  'Formula: [Name], saw [specific friction] — [peer] [quantified result]. Worth a look? ' +
  'Example: Maya, saw Acme\'s checkout forces account signup — Marlow cut cart abandonment 18%. Worth a look?';

// The gate wants UTF-8 text of 1 to 280 characters in /output/entry.txt;
// this entry is 190 characters with no trailing newline, so the judged
// text is exactly the formula and example above. mkdirSync keeps the run
// working whether or not the sandbox pre-created /output.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
