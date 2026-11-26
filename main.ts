// thinking (v2): hello from the dryer's drum. This batch holds no orders beyond one slot: emit the line.
import { mkdir, writeFile } from 'node:fs/promises';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Own directory anchors a relative MAKEFUN_OUTPUT_DIR beside this script.
const ownDir = fileURLToPath(new URL('.', import.meta.url));
const configuredDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputDir = isAbsolute(configuredDir) ? configuredDir : join(ownDir, configuredDir);

// thinking (v3): one status update, exactly 93 plain ASCII characters, deliberately without a trailing newline.
const update = "Update: I've been adopted by a dryer. Send my regards to my twin, probably a lint roller now.";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), update, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(update, 'utf8')} bytes`);
