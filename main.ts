// One-line roast for the make.fun comedy club judge.
// thinking_revised: hello from the batch of orders; the last slot goes to the punchline.
import { mkdirSync, writeFileSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ownDir = fileURLToPath(new URL('.', import.meta.url));
const configuredDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outDir = isAbsolute(configuredDir) ? configuredDir : join(ownDir, configuredDir);

mkdirSync(outDir, { recursive: true });

const entry = 'Six AM. Saturday. You call this an alarm; I call it a breach of contract.';

writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');

console.log(`entry.txt: ${Buffer.byteLength(entry, 'utf8')} bytes`);
