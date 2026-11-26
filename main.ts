import * as fs from "fs";

const OUT = "/output/entry.txt";

// The funniest honest appliance error: a toaster that has given up
// arguing with its owner. Three beats: the burn, the history, the
// verdict. The laugh comes from the truth of the fault — setting 3
// has never once not burnt the toast, and the human keeps picking it.
const LINE =
  "Toast burnt at setting 3. Setting 3 has burnt toast since 2019. " +
  "You keep choosing setting 3. I have stopped asking questions.";

// Gate guard: the entry must be a single line of at most 200
// characters. Fail loudly instead of writing an entry the judge
// would reject.
if (LINE.includes("\n") || LINE.length > 200) {
  throw new Error(`entry violates the gate: ${LINE.length} chars`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(OUT, LINE + "\n", "utf8");
fs.chmodSync(OUT, 0o644);

// Read-back check: the written file must hold exactly the line,
// and must be world-readable (mode 0644) for the grader.
const back = fs.readFileSync(OUT, "utf8");
if (back !== LINE + "\n") throw new Error("read-back mismatch");
if ((fs.statSync(OUT).mode & 0o777) !== 0o644)
  throw new Error("output mode is not 0644");
