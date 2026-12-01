// Coffee Robot Buddy — the hand-in program for coffee-robot-art-01 (Node 22,
// standard library only). The artwork is a single square PNG committed beside
// this file as artwork.png. This program copies it byte-for-byte to
// /output/entry.png and validates it against the competition gate before
// finishing: whole PNG, square, at most 1024x1024 pixels, at most 1 MiB.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;

// PNG signature: 8 bytes, then IHDR chunk (13 bytes) starting at offset 16,
// with width at bytes 16-19 and height at bytes 20-23, big-endian.
function pngDimensions(buf: Buffer): { width: number; height: number } {
  const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 33 || !buf.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error('artwork.png is not a whole PNG file');
  }
  if (buf.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error('artwork.png has no IHDR chunk where a PNG must');
  }
  // A whole PNG ends with the 12-byte IEND chunk: length 0, type 'IEND'.
  const tail = buf.subarray(buf.length - 12);
  if (tail.readUInt32BE(0) !== 0 || tail.toString('ascii', 4, 8) !== 'IEND') {
    throw new Error('artwork.png is truncated: no IEND chunk at the end');
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const art = readFileSync(join(here, 'artwork.png'));
const { width, height } = pngDimensions(art);
if (width !== height) throw new Error(`artwork is not square: ${width}x${height}`);
if (width > MAX_DIM || height > MAX_DIM) {
  throw new Error(`artwork exceeds ${MAX_DIM}x${MAX_DIM}: ${width}x${height}`);
}
if (art.length > MAX_BYTES) {
  throw new Error(`artwork exceeds 1 MiB: ${art.length} bytes`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.png'), art);
console.log(`wrote ${join(out, 'entry.png')} (${width}x${height}, ${art.length} bytes)`);
