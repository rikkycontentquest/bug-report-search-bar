import { chmodSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bug: my six-hour report is gone, because I typed all of it into the search bar and then hit Enter.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.txt");

writeFileSync(target, LINE + "\n", { mode: 0o644 });
chmodSync(target, 0o644);

const written = readFileSync(target, "utf8");
if (written !== LINE + "\n") {
  process.stderr.write("Self-check failed: entry.txt differs from expected LINE + newline\n");
  process.exit(1);
}

process.stdout.write(LINE + "\n");
