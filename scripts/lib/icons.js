/**
 * Generates raster brand assets with no image libraries: PNG app icons, favicon.ico and a
 * default Open Graph image. Drawn from simple geometry matching favicon.svg.
 * Replace og-default.png with a real branded photo/design when available (docs/image-plan.md).
 */
const zlib = require('zlib');

const NAVY = [79, 16, 34]; // burgundy #4f1022
const NAVY2 = [127, 27, 54]; // #7f1b36
const AMBER = [251, 191, 36];
const AMBER_D = [217, 119, 6];

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function encodePNG(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]);
}

/** Point-in-polygon (even-odd). */
function inPoly(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function distToSeg(px, py, [x1, y1], [x2, y2]) {
  const dx = x2 - x1, dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

/**
 * Render the box mark into a w×h canvas. `bg` may be 'rounded' (icon) or a fill colour function.
 * Coordinates use the 64-unit favicon space, scaled by s and offset by (ox, oy). 2×2 supersampling.
 */
function render(w, h, { s, ox, oy, rounded, bgFn }) {
  const buf = Buffer.alloc(w * h * 4);
  const box = [[32, 12], [52, 21], [52, 43], [32, 52], [12, 43], [12, 21]];
  const lines = [[[12, 21], [32, 30]], [[32, 30], [52, 21]], [[32, 30], [32, 52]]];
  const tape = [[[22, 16.5], [42, 25.5]], [[42, 25.5], [42, 32.5]]];
  const SS = [0.25, 0.75];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let acc = [0, 0, 0, 0];
      for (const sy of SS) for (const sx of SS) {
        const X = (x + sx - ox) / s, Y = (y + sy - oy) / s;
        let c = bgFn ? bgFn(x, y) : NAVY, a = 255;
        if (rounded) {
          const r = 14, cx = Math.min(Math.max(X, r), 64 - r), cy = Math.min(Math.max(Y, r), 64 - r);
          if (X < 0 || Y < 0 || X > 64 || Y > 64 || Math.hypot(X - cx, Y - cy) > r) a = 0;
        }
        if (inPoly(X, Y, box)) {
          c = AMBER;
          if (tape.some((l) => distToSeg(X, Y, l[0], l[1]) < 1.5)) c = AMBER_D;
          if (lines.some((l) => distToSeg(X, Y, l[0], l[1]) < 1.5)) c = NAVY;
        }
        acc = [acc[0] + c[0] * a, acc[1] + c[1] * a, acc[2] + c[2] * a, acc[3] + a];
      }
      const i = (y * w + x) * 4, A = acc[3];
      buf[i] = A ? acc[0] / A : 0; buf[i + 1] = A ? acc[1] / A : 0; buf[i + 2] = A ? acc[2] / A : 0; buf[i + 3] = A / 4;
    }
  }
  return encodePNG(w, h, buf);
}

function iconPNG(size, { maskable = false } = {}) {
  // maskable icons need ~10% safe padding and a full-bleed background
  if (maskable) {
    const s = (size * 0.72) / 64, off = (size - 64 * s) / 2;
    return render(size, size, { s, ox: off, oy: off, rounded: false });
  }
  return render(size, size, { s: size / 64, ox: 0, oy: 0, rounded: true });
}

function ogImage() {
  const w = 1200, h = 630;
  const s = 6, ox = w - 64 * s - 150, oy = (h - 64 * s) / 2;
  // diagonal navy gradient + faint grid
  const bgFn = (x, y) => {
    const t = (x / w + y / h) / 2;
    const c = NAVY.map((v, k) => Math.round(v + (NAVY2[k] - v) * t));
    if ((x % 60 === 0 || y % 60 === 0)) return c.map((v) => v + 6);
    return c;
  };
  return render(w, h, { s, ox, oy, rounded: false, bgFn });
}

function icoFromPNGs(pngs) {
  // ICO container with embedded PNG images (supported by all modern browsers).
  const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = [], datas = [];
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16);
    e[0] = size >= 256 ? 0 : size; e[1] = size >= 256 ? 0 : size; e[2] = 0; e[3] = 0;
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(data.length, 8); e.writeUInt32LE(offset, 12);
    offset += data.length; entries.push(e); datas.push(data);
  }
  return Buffer.concat([header, ...entries, ...datas]);
}

module.exports = { iconPNG, ogImage, icoFromPNGs };
