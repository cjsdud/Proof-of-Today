// 외부 의존성 없이 PNG 아이콘을 생성하는 스크립트입니다.
// 빌드 전에 한 번만 실행하면 public/icon-192.png, public/icon-512.png 가 만들어집니다.
//   node scripts/generate-icons.mjs
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const INK = [22, 38, 61];
const LEAF = [184, 227, 106];
const CANVAS = [247, 246, 241];

function px(buf, w, x, y, [r, g, b]) {
  const i = (y * w + x) * 4;
  buf[i] = r;
  buf[i + 1] = g;
  buf[i + 2] = b;
  buf[i + 3] = 255;
}

function makeImage(size) {
  const buf = Buffer.alloc(size * size * 4);
  const c = size / 2;
  const ringR = size * 0.32;
  const ringW = size * 0.045;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      px(buf, size, x, y, INK); // 배경 (밤)
      const d = Math.hypot(x - c, y - (c - size * 0.04));
      if (Math.abs(d - ringR) <= ringW) px(buf, size, x, y, LEAF); // 새벽 빛 링
    }
  }
  // 체크 표시
  const drawDot = (cx, cy, rad, color) => {
    for (let y = -rad; y <= rad; y++)
      for (let x = -rad; x <= rad; x++)
        if (x * x + y * y <= rad * rad)
          px(buf, size, Math.round(cx + x), Math.round(cy + y), color);
  };
  const t = size * 0.028;
  const cy = c - size * 0.04;
  for (let s = 0; s <= 1; s += 0.01) {
    drawDot(c - size * 0.12 + s * (size * 0.05), cy + s * (size * 0.07), t, LEAF);
  }
  for (let s = 0; s <= 1; s += 0.01) {
    drawDot(c - size * 0.07 + s * (size * 0.14), cy + size * 0.07 - s * (size * 0.16), t, LEAF);
  }
  // 받침 점
  drawDot(c, c + size * 0.26, size * 0.02, CANVAS);
  return buf;
}

function encodePng(size, rgba) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0; // filter: none
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, "ascii");
    const body = Buffer.concat([typeBuf, data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body) >>> 0, 0);
    return Buffer.concat([len, body, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    sig,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const crcTable = (() => {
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
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return c ^ 0xffffffff;
}

mkdirSync(join(root, "public"), { recursive: true });
for (const size of [192, 512]) {
  const png = encodePng(size, makeImage(size));
  writeFileSync(join(root, "public", `icon-${size}.png`), png);
  console.log(`generated public/icon-${size}.png`);
}
