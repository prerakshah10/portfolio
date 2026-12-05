// One-time image prep: source photos → web-sized WebP in /images (imported by components).
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const jobs = [
  { src: "images/source/profile.jpg", out: "images/profile.webp", width: 900 },
];

await mkdir("images", { recursive: true });
for (const j of jobs) {
  const info = await sharp(j.src).resize({ width: j.width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(j.out);
  console.log(`${j.out}  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
