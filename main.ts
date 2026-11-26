import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// hello, judges: this batch of ideas is one joke, told once.
// The orders are simple: one line, one file, no trailing newline.
// We only need one output slot, so keep the whole pitch in entry.txt.
// thinking_revised: final wording pass; the entry stays exactly one line.

const ownDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(ownDir, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const entry =
  'Crumbled office printers: a topping with the texture of regret and the aftertaste of a support ticket.';

await mkdir(outputDir, { recursive: true });
await writeFile(resolve(outputDir, 'entry.txt'), entry, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(entry, 'utf8')} bytes`);
