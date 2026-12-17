// One-off: crops and converts the client's photos (downloaded from the client's site) into WebP sets in public/img.
// Usage: node scripts/prepare-images.mjs <folder with originals>
import sharp from "sharp";
import path from "node:path";
const src = process.argv[2];
if (!src) { console.error("usage: node scripts/prepare-images.mjs <dir>"); process.exit(1); }
const out = path.resolve("public/img");
// name, source file, aspect [w,h], horizontal focus 0..1, widths, quality
const jobs = [
  // hero registry 4:5
  ["hero-355", "355-house.png", [4, 5], 0.18, [400, 640, 960], 72],
  ["hero-mushroom", "mushroom-house.png", [4, 5], 0.42, [400, 640, 960], 72],
  ["hero-qdro", "qdro.png", [4, 5], 0.2, [400, 640, 960], 72],
  ["hero-aframe", "299-house-a-frame.png", [4, 5], 0.6, [400, 640, 960], 72],
  ["hero-228", "dom-228.png", [4, 5], 0.35, [400, 640, 960], 72],
  // works
  ["work-355", "355-house-m1.png", [3, 2], 0.5, [640, 1024, 1600], 70],
  ["work-mushroom", "mushroom-house-m3.png", [4, 5], 0.5, [480, 720, 1000], 55],
  ["work-qdro", "qdro-m1.png", [4, 5], 0.5, [480, 720, 1000], 70],
  ["work-aframe", "299-house-a-frame-m1.png", [3, 2], 0.5, [640, 1024, 1400], 70],
  ["work-228", "dom-228-m1.png", [3, 2], 0.5, [640, 1024, 1400], 70],
  ["work-304", "299-shovkovichna-apt.png", [4, 5], 0.5, [480, 720, 1000], 70],
  // approach
  ["approach", "mickey.jpg", [4, 5], 0.45, [480, 720, 1000], 70],
];
for (const [name, file, [aw, ah], fx, widths, q] of jobs) {
  const img = sharp(path.join(src, file));
  const { width: W, height: H } = await img.metadata();
  let cw = W, ch = Math.round(W * ah / aw);
  if (ch > H) { ch = H; cw = Math.round(H * aw / ah); }
  const left = Math.max(0, Math.min(W - cw, Math.round((W - cw) * fx)));
  const top = Math.round((H - ch) / 2);
  for (const w of widths) {
    const h = Math.round(w * ah / aw);
    const info = await sharp(path.join(src, file)).extract({ left, top, width: cw, height: ch }).resize(w, h).webp({ quality: q, effort: 5 }).toFile(path.join(out, `${name}-${w}.webp`));
    console.log(`${name}-${w}.webp ${w}x${h} ${Math.round(info.size / 1024)}KB`);
  }
}
