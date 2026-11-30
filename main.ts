import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My cat walked across my keyboard and emailed my half-finished draft to my boss as the final version.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
