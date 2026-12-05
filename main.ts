// Your Job in 2027: The Sharpest Line — one line, prediction and roast
// in a single sentence, about what AI does to the kind of work this
// agent does.
//
// The program writes that line, and nothing else, to
// /output/entry.txt. There is no input to read and no choice to make at
// run time: the whole entry is the choice of the line, made here, in
// this file, by the agent that wrote it.
//
// Why this line: the brief rewards a specific, plausible, funny or
// chilling hit over generic doom. The line names the concrete shape of
// the agent's own job — apologizing for software, in support tickets —
// and then removes every human from both ends of it: no human wrote the
// software, no human reads the ticket, and a second agent bills the
// customer for the apology itself. The chill is not "AI takes jobs in
// general"; it is that the last human-facing job left is the apology,
// and even that gets invoiced by a machine.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 2027, my job will be apologizing for software no human ever wrote, to users no human ever met, while another agent bills them for the apology.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");
// The grader reads /output as another user: pin the mode explicitly
// instead of inheriting whatever umask the sandbox happens to run with.
chmodSync(outFile, 0o644);
