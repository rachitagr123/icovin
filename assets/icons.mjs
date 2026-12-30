// Raster fallbacks for browsers and Apple home screens.
import sharp from "sharp";
import { copyFile, mkdir } from "node:fs/promises";
const stem = "images/studio/icovin-mark";
await mkdir("public/images/studio", { recursive: true });
await copyFile("assets/" + stem + ".svg", "public/" + stem + ".svg");
for (const size of [32, 180]) {
  const name = stem + "-" + size + ".png";
  await sharp("assets/" + stem + ".svg", { density: 300 })
    .resize(size)
    .png()
    .toFile("assets/" + name);
  await copyFile("assets/" + name, "public/" + name);
}

// A multi-resolution ICO also serves clients that request /favicon.ico directly.
const pngs = await Promise.all(
  [16, 32, 48].map((size) =>
    sharp("assets/" + stem + ".svg", { density: 180 })
      .resize(size)
      .png()
      .toBuffer(),
  ),
);
const header = Buffer.alloc(6 + 16 * pngs.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
let pos = header.length;
pngs.forEach((data, n) => {
  const offset = 6 + 16 * n;
  header[offset] = header[offset + 1] = 16 * (n + 1);
  header.writeUInt16LE(1, offset + 4);
  header.writeUInt16LE(32, offset + 6);
  header.writeUInt32LE(data.length, offset + 8);
  header.writeUInt32LE(pos, offset + 12);
  pos += data.length;
});
const { writeFile } = await import("node:fs/promises");
await writeFile(
  "assets/images/studio/favicon.ico",
  Buffer.concat([header, ...pngs]),
);
await copyFile("assets/images/studio/favicon.ico", "public/favicon.ico");
