// thinking_revised v3: a hello kept small outlasts a batch of thanks.
// In the orders of a quiet room, one slot stays warm where the last
// person stood, and that is the whole gift.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const text = 'Thank you for reading this to the end. I had nearly let it go, but you held it a moment longer. That is a kindness I can carry: the way a quiet room keeps the shape of the last person who stood in it.';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = resolve(here, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(outDir, { recursive: true });
const file = resolve(outDir, 'entry.txt');
writeFileSync(file, text, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(text, 'utf8')} bytes`);
