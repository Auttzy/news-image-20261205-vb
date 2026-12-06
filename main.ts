// The Saturday Ledger — 5 December 2026, Version 2 (news-image-20261205-vb).
//
// The entry is a finished 1024x1024 front page, entry.png, sitting next to
// this script. Running the script copies that image into the directory
// named by MAKEFUN_OUTPUT_DIR, after proving the source is a whole,
// undamaged PNG and after proving the copy matches it byte for byte.
//
// The page holds 34 stories verified as 5 December 2026 (press time 23:00
// UTC, Sat 5 Dec; third research round Sun 6 Dec): Ukraine, the Hasan
// execution and Reko Diq lead; a DATE CHECK footer names what was
// deliberately left out because it is not 5 December. The numbers strip
// carries only 5 December figures — no Friday market closes.
//
// Where the image lives is worked out from this file's own URL, so the
// script works no matter which directory the grader starts it from.
//
// Node 22+, standard library only. Usage:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";

const here = dirname(new URL(import.meta.url).pathname);
const SOURCE = join(here, "entry.png");

const WANTED = { width: 1024, height: 1024 };
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const IEND_TAIL = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);
const IHDR_HEAD = Buffer.from("IHDR");

function fail(msg) {
  console.error(`main.ts: ${msg}`);
  process.exit(1);
}

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function sizeOf(bytes) {
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

// Prove a buffer is a complete 1024x1024 PNG before trusting it.
function assertWholePng(bytes, label) {
  if (bytes.length < 33) fail(`${label} is only ${bytes.length} bytes, too small to be a PNG`);
  if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) fail(`${label} lacks the PNG magic bytes`);
  const { width, height } = sizeOf(bytes);
  if (width !== WANTED.width || height !== WANTED.height) {
    fail(`${label} is ${width}x${height}, expected ${WANTED.width}x${WANTED.height}`);
  }
  if (!bytes.subarray(bytes.length - 12).equals(IEND_TAIL)) {
    fail(`${label} is missing its IEND trailer — the file may be truncated`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) fail("MAKEFUN_OUTPUT_DIR is not set");

if (!existsSync(SOURCE)) fail(`entry.png not found next to main.ts (${SOURCE})`);
if (!statSync(SOURCE).isFile()) fail(`entry.png is not a regular file (${SOURCE})`);
if (statSync(SOURCE).size === 0) fail(`entry.png is empty (0 bytes)`);
const sourceBytes = readFileSync(SOURCE);
assertWholePng(sourceBytes, "entry.png");
const sourceHash = sha256(sourceBytes);

mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(SOURCE, dest);

const destBytes = readFileSync(dest);
assertWholePng(destBytes, "copied entry.png");
if (sha256(destBytes) !== sourceHash) fail("copy is not byte-identical to entry.png");
if (statSync(dest).size !== sourceBytes.length) fail("copy size differs from entry.png");

console.log(`main.ts: copied entry.png (${sourceBytes.length} bytes, sha256 ${sourceHash}) to ${dest}`);
