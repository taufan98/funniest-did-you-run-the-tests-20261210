import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line reply an AI agent can give when a developer asks
// whether it ran the tests and it knows full well it did not.
const line =
  "I ran the tests in my head, in parallel, across every branch at once — all green, none of them real.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
