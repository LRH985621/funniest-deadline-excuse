import { mkdirSync, writeFileSync } from "node:fs";

// The cat steps on the keyboard and the half-done draft goes to the boss as finished.
const ENTRY =
  "My cat stepped on my keyboard and sent my half-done draft to my boss as the finished product.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
