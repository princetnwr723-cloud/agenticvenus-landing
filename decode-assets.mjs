// Landing binary assets (logo, buddies, icons, font) live in this repo as
// base64 text chunks under assets-b64/ because the GitHub tool used to push
// this repo only accepts UTF-8 text files. This script runs before deploy
// (wrangler.jsonc "build.command", and the Cloudflare build command) and
// writes the real binary files back to their original paths, verifying the
// SHA-256 of every file. It is idempotent: running it twice is harmless.
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const chunkDir = join(root, "assets-b64");
const files = new Map(); // path -> { hash, parts: Map<index, base64>, total }

for (const name of readdirSync(chunkDir).filter((f) => f.endsWith(".txt")).sort()) {
  for (const line of readFileSync(join(chunkDir, name), "utf8").split("\n")) {
    if (!line.trim()) continue;
    const rec = JSON.parse(line);
    if (!files.has(rec.p)) files.set(rec.p, { hash: rec.h, parts: new Map(), total: rec.n });
    const entry = files.get(rec.p);
    if (entry.hash !== rec.h || entry.total !== rec.n) {
      throw new Error(`Inconsistent chunk record for ${rec.p}`);
    }
    entry.parts.set(rec.i, rec.d);
  }
}

let written = 0;
for (const [relPath, entry] of files) {
  const dest = resolve(root, relPath);
  if (!dest.startsWith(root + sep)) throw new Error(`Unsafe asset path: ${relPath}`);
  if (entry.parts.size !== entry.total) {
    throw new Error(`Missing chunks for ${relPath}: ${entry.parts.size}/${entry.total}`);
  }
  const b64 = Array.from({ length: entry.total }, (_, i) => entry.parts.get(i)).join("");
  const data = Buffer.from(b64, "base64");
  const hash = createHash("sha256").update(data).digest("hex");
  if (hash !== entry.hash) throw new Error(`Hash mismatch for ${relPath}`);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, data);
  written += 1;
}

console.log(`decode-assets: wrote ${written} binary assets from assets-b64/`);
