// Minimalist Muji-style calendar & property notice icon for uk-section21-notice.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const s = 1 / n;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) * s;
      const v = (y + 0.5) * s;

      // Outer rounded card border in warm paper #f5f3ec on deep forest #345747
      const inBox = u >= 0.22 && u <= 0.78 && v >= 0.24 && v <= 0.78;
      const stroke = Math.max(0.032, 2.5 * s);
      const onBorder =
        inBox &&
        (u - 0.22 < stroke || 0.78 - u < stroke || v - 0.24 < stroke || 0.78 - v < stroke);
      const onHeaderBar = inBox && v >= 0.24 && v <= 0.36;
      const onLeftPin = u >= 0.34 && u <= 0.39 && v >= 0.17 && v <= 0.27;
      const onRightPin = u >= 0.61 && u <= 0.66 && v >= 0.17 && v <= 0.27;

      // Crisp geometric tick mark inside calendar
      const d1 = Math.abs((v - 0.56) - (u - 0.42)) < stroke * 0.8 && u >= 0.36 && u <= 0.45;
      const d2 = Math.abs((v - 0.63) + (u - 0.45) * 1.15) < stroke * 0.8 && u >= 0.44 && u <= 0.64;

      const ink = onBorder || onHeaderBar || onLeftPin || onRightPin || d1 || d2;
      data.writeUIntBE(ink ? 0xf5f3ec : 0x345747, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
