import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = new URL("../public/icons/", import.meta.url);
mkdirSync(OUT_DIR, { recursive: true });
for (const [n, s] of [["icon-192.png", 192], ["icon-512.png", 512]]) {
  const raw = Buffer.alloc((s * 4 + 1) * s);
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const i = y * (s * 4 + 1) + 1 + x * 4;
    const inside = Math.hypot(x - s / 2, y - s / 2) < s * 0.45;
    raw[i] = inside ? 226 : 251; raw[i + 1] = inside ? 87 : 247; raw[i + 2] = inside ? 31 : 242; raw[i + 3] = inside ? 255 : 0;
  }
  writeFileSync(new URL(n, OUT_DIR), encode(s, s, raw));
  console.log("icons:", n, s);
}
function encode(w: number, h: number, raw: Buffer) {
  return raw;
}
