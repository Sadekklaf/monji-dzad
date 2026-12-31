import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(__dirname, "..");
const read = (p: string) => readFileSync(join(root, p), "utf8");

/** Reads width/height straight from the PNG IHDR chunk (no extra deps). */
function pngSize(path: string): { width: number; height: number } {
  const buf = readFileSync(join(root, path));
  expect(buf.subarray(1, 4).toString("ascii")).toBe("PNG");
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

describe("PWA manifest", () => {
  const manifest = JSON.parse(read("public/manifest.webmanifest"));

  it("declares the required app identity and standalone display", () => {
    expect(manifest.name).toContain("مونجي");
    expect(manifest.short_name).toBeTruthy();
    expect(manifest.start_url).toBe("./");
    expect(manifest.scope).toBe("./");
    expect(manifest.display).toBe("standalone");
    expect(manifest.lang).toBe("ar");
    expect(manifest.dir).toBe("rtl");
    expect(manifest.theme_color).toMatch(/^#[0-9a-f]{6}$/i);
    expect(manifest.background_color).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("has 192 and 512 icons, plus maskable variants", () => {
    const icons: Array<{ src: string; sizes: string; purpose?: string }> = manifest.icons;
    expect(icons.some((i) => i.sizes === "192x192" && i.purpose === "any")).toBe(true);
    expect(icons.some((i) => i.sizes === "512x512" && i.purpose === "any")).toBe(true);
    expect(icons.some((i) => i.purpose === "maskable")).toBe(true);
  });

  it("every icon file exists and matches its declared size", () => {
    for (const icon of manifest.icons as Array<{ src: string; sizes: string }>) {
      const file = join("public", icon.src);
      expect(existsSync(join(root, file)), file).toBe(true);
      const [w, h] = icon.sizes.split("x").map(Number);
      expect(pngSize(file)).toEqual({ width: w, height: h });
    }
  });

  it("shortcuts point to static routes with icons", () => {
    for (const s of manifest.shortcuts as Array<{ url: string; icons: Array<{ src: string }> }>) {
      expect(s.url.startsWith("./")).toBe(true);
      expect(existsSync(join(root, "public", s.icons[0].src))).toBe(true);
    }
  });

  it("apple touch icon exists at 180x180", () => {
    expect(pngSize("public/icons/apple-touch-icon.png")).toEqual({ width: 180, height: 180 });
  });
});

describe("service worker", () => {
  const sw = read("public/sw.js");

  it("keeps the precache marker injected by the build", () => {
    expect(sw).toContain("/*__PRECACHE__*/");
  });

  it("handles install/activate/fetch and navigation fallback", () => {
    expect(sw).toContain('addEventListener("install"');
    expect(sw).toContain('addEventListener("activate"');
    expect(sw).toContain('addEventListener("fetch"');
    expect(sw).toContain("caches.open");
    expect(sw).toContain("SKIP_WAITING");
  });
});
