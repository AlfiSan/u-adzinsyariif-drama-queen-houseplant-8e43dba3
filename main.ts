import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant — one line, in the plant's own voice.
// A concrete scene (the owner bragging to a friend) with a spiteful turn:
// the plant is dying of thirst on purpose, just to prove the brag wrong.
const line =
  "You told your friend I'm 'basically unkillable,' and I haven't had a drink since October just to prove you wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
