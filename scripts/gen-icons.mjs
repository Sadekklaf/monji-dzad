// Pure-Node PWA icon generator (no native deps, no native tools).
// Renders the Monji DZ scooter artwork via signed-distance fields with 4x4
// supersampling and writes PNGs with a minimal built-in encoder.
//
//   node scripts/gen-icons.mjs   -> public/icons/*.png
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = new URL("../public/icons/", import.meta.url);
mkdirSync(OUT_DIR, { recursive: true });

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const mix = (a, b, t) => a + (b - a) * t;
const hex = (h) => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];

function sdRoundRect(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - hw + r;
  const dy = Math.abs(py - cy) - hh + r;
  const ax = Math.max(dx, 0);
  const ay = Math.max(dy, 0);
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(ax, ay) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = clamp01((pax * bax + pay * bay) / (bax * bax + bay * bay));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

const inside = (d) => d <= 0;

function artwork(px, py, s) {
  const x = (px - 256) / s + 256;
  const y = (py - 256) / s + 256;

  if (inside(sdRoundRect(x, y, 140, 206, 66, 56, 20))) return "box";
  if (sdSegment(x, y, 96, 190, 184, 190) <= 7) return "stripe";
  if (sdSegment(x, y, 96, 222, 184, 222) <= 7) return "stripe";
  if (inside(sdRoundRect(x, y, 184, 293, 64, 17, 17))) return "white";
  if (sdSegment(x, y, 150, 308, 150, 334) <= 12) return "white";
  if (sdSegment(x, y, 132, 344, 328, 344) <= 15) return "white";
  if (sdSegment(x, y, 330, 344, 372, 222) <= 14) return "white";
  if (sdSegment(x, y, 330, 212, 426, 212) <= 14) return "white";
  if (Math.hypot(x - 148, y - 372) <= 58) {
    return Math.hypot(x - 148, y - 372) <= 26 ? "stripe" : "white";
  }
  if (Math.hypot(x - 368, y - 372) <= 58) {
    return Math.hypot(x - 368, y - 372) <= 26 ? "stripe" : "white";
  }
  return null;
}

const STOPS = [
  [0.0, hex("#f27a3a")],
  [0.55, hex("#e2571f")],
  [1.0, hex("#b23c10")],
];
const BRAND = hex("#e2571f");

function gradient(t) {
  t = clamp01(t);
  for (let i = 1; i < STOPS.length; i++) {
    if (t <= STOPS[i][0]) {
      const [t0, c0] = STOPS[i - 1];
      const [t1, c1] = STOPS[i];
      const k = (t - t0) / (t1 - t0);
      return [mix(c0[0], c1[0], k), mix(c0[1], c1[1], k), mix(c0[2], c1[2], k)];
    }
  }
  return STOPS[STOPS.length - 1][1];
}

function sample(px, py, { artScale, radius }) {
  if (sdRoundRect(px, py, 256, 256, 256, 256, radius) > 0) return null;

  let [r, g, b] = gradient((px + py) / 1024);
  const d = Math.hypot(px - 0.28 * 512, py - 0.2 * 512);
  const glow = 0.35 * clamp01(1 - d / (0.9 * 512));
  r = mix(r, 255, glow);
  g = mix(g, 255, glow);
  b = mix(b, 255, glow);

  const hit = artwork(px, py, artScale);
  if (hit === "box" || hit === "white") return [255, 255, 255, 255];
  if (hit === "stripe") return [...BRAND, 255];
  return [r, g, b, 255];
}

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePng(width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function render(size, { scale, radius }) {
  const out = Buffer.alloc(size * size * 4);
  const SS = 4;
  const pxScale = 512 / size;
  const artScale = scale;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const px = (x + (sx + 0.5) / SS) * pxScale;
          const py = (y + (sy + 0.5) / SS) * pxScale;
          const c = sample(px, py, { artScale, radius });
          if (c) {
            r += c[0];
            g += c[1];
            b += c[2];
            a += 255;
          }
        }
      }
      const n = SS * SS;
      const i = (y * size + x) * 4;
      if (a > 0) {
        const covered = a / 255;
        out[i] = Math.round(r / covered);
        out[i + 1] = Math.round(g / covered);
        out[i + 2] = Math.round(b / covered);
        out[i + 3] = Math.round(a / n);
      }
    }
  }
  return out;
}

const TARGETS = [
  ["icon-192.png", 192, { scale: 0.78, radius: 112 }],
  ["icon-512.png", 512, { scale: 0.78, radius: 112 }],
  ["maskable-192.png", 192, { scale: 0.62, radius: 0 }],
  ["maskable-512.png", 512, { scale: 0.62, radius: 0 }],
  ["apple-touch-icon.png", 180, { scale: 0.78, radius: 0 }],
  ["favicon-32.png", 32, { scale: 0.78, radius: 112 }],
  ["favicon-64.png", 64, { scale: 0.78, radius: 112 }],
];

for (const [name, size, opts] of TARGETS) {
  const png = encodePng(size, size, render(size, opts));
  writeFileSync(new URL(name, OUT_DIR), png);
  console.log(`icons: ${name} ${size}x${size} (${png.length} bytes)`);
}
