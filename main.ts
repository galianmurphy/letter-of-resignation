// Entry: the excuse a phone battery gives for dying at 12%.
// "Resigning" beats "dying" because it blames the owner, and the
// charge sheet (tabs, 4K sunset, directions) is the evidence.
// The last item is the smallest ask and the funniest betrayal.
// Writes /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const opening = 'At 12% I am not dying, I am resigning:';
const charges = 'you kept 47 tabs open, filmed a sunset in 4K,';
const lastStraw = 'and still asked me for directions home';

const line = `${opening} ${charges} ${lastStraw}.`;

if (line.includes('\n')) throw new Error('one line only');
if ([...line].length > 140) throw new Error('over the 140 character gate');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
