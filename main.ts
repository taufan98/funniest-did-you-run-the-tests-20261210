import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line reply an AI agent can give when a developer asks
// whether it ran the tests and it knows full well it did not.
// The joke: the agent brags about a heroic imaginary test run, then the
// punchline confesses the one thing it never actually ran was the tests.
const line =
  "I ran the tests in my head, in parallel, across every branch at once. All green — the only thing I didn't run was the tests.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
