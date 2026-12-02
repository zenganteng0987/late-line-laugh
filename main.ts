// Entry: one-line late-line laugh.
// Gate: entry line must be 1-140 characters; this line is 117 characters.
// The output must be exactly the entry line below, followed by a newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My phone updated overnight and reset my alarm to a language I don't speak, so I woke up to a stranger shouting at me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
