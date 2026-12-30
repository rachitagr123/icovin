// Export the supplied red stamp on transparent stock for both header colours.
// Green measures the paper coverage in this single-ink print.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
const dest = "assets/images/studio";
await mkdir(dest, { recursive: true });
const { data, info } = await sharp("assets/images/icovin.jpg")
  .extract({ left: 292, top: 52, width: 1012, height: 448 })
  .resize(480)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  data[i + 3] = Math.max(0, Math.min(255, (248 - data[i + 1]) * 1.04));
  data[i] = 184;
  data[i + 1] = 0;
  data[i + 2] = 0;
}
await sharp(data, { raw: info })
  .webp({ lossless: true })
  .toFile(dest + "/icovin.webp");
