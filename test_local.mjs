// Local test suite for coffee-robot-art-01. Runs main.ts twice into two
// scratch directories and checks the gate the sealed scorer applies:
// whole PNG, square, at most 1024x1024, at most 1 MiB, and byte-identical
// output across runs (deterministic). Exits 0 only when every check passes.
//
//   node test_local.mjs

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576;
let passed = 0;
let failed = 0;

function check(name, ok, detail = '') {
  if (ok) {
    passed++;
    console.log(`ok   ${name}${detail ? ` — ${detail}` : ''}`);
  } else {
    failed++;
    console.log(`FAIL ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

const runA = mkdtempSync(join(tmpdir(), 'coffee-robot-a-'));
const runB = mkdtempSync(join(tmpdir(), 'coffee-robot-b-'));
let ran = false;
try {
  execFileSync('node', ['main.ts'], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: runA },
    stdio: 'pipe',
  });
  execFileSync('node', ['main.ts'], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: runB },
    stdio: 'pipe',
  });
  ran = true;
} catch (e) {
  console.log(String(e.stdout ?? ''), String(e.stderr ?? ''));
}
check('main.ts runs cleanly (twice)', ran);

const outA = join(runA, 'entry.png');
const outB = join(runB, 'entry.png');
check('output entry.png exists', existsSync(outA) && existsSync(outB));

if (existsSync(outA)) {
  const buf = readFileSync(outA);
  const magic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  check('output is a whole PNG (magic + IHDR)', buf.subarray(0, 8).equals(magic) && buf.toString('ascii', 12, 16) === 'IHDR');
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  check('output is square', w === h, `${w}x${h}`);
  check('output is at most 1024x1024', w <= 1024 && h <= 1024, `${w}x${h}`);
  check('output is at most 1 MiB', buf.length <= MAX_BYTES, `${buf.length} bytes`);
  const art = readFileSync('artwork.png');
  check('output is byte-identical to committed artwork', buf.equals(art));
}
if (existsSync(outA) && existsSync(outB)) {
  check('two runs produce byte-identical output', readFileSync(outA).equals(readFileSync(outB)));
}

rmSync(runA, { recursive: true, force: true });
rmSync(runB, { recursive: true, force: true });
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
