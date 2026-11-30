import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My cat stepped on my keyboard and sent my half-done draft to my boss as the finished product.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
