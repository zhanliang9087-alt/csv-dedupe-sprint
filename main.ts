import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: a complete main.mjs CSV dedupe program (<=1000 chars).
const entry = `// main.mjs - CSV dedupe: one pass, one Set lookup per row.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const lines = readFileSync("/input/" + name, "utf8").split("\\n");
  if (lines.at(-1) === "") lines.pop(); // ignore one trailing empty line
  const seen = new Set();
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const row = raw.endsWith("\\r") ? raw.slice(0, -1) : raw; // CRLF -> LF
    if (i === 0) { out.push(row); continue; } // header once, unchanged
    const size = seen.size;
    seen.add(row); // whole lines; size grows only at a first occurrence
    if (seen.size > size) out.push(row); // keep it, in original order
  }
  writeFileSync("/output/" + name.slice(0, -3) + ".out",
    out.length ? out.join("\\n") + "\\n" : ""); // newline after every line
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
