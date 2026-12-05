// GitHub Pages serves extension-less files as application/octet-stream, which social
// sites reject for share images. Give the generated OG images a .png name and update references.
import { readdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
const files = await readdir(OUT, { recursive: true });
let renamed = 0, patched = 0;

for (const f of files) {
  if (f.replaceAll("\\", "/").endsWith("opengraph-image")) {
    await rename(join(OUT, f), join(OUT, `${f}.png`));
    renamed++;
  }
}
for (const f of files) {
  if (!/\.(html|txt)$/.test(f)) continue;
  const p = join(OUT, f);
  const s = await readFile(p, "utf8");
  const t = s.replace(/opengraph-image(\?[0-9a-z]+)?(?![.\w])/g, "opengraph-image.png");
  if (t !== s) { await writeFile(p, t); patched++; }
}
console.log(`postbuild: ${renamed} OG images renamed, ${patched} files updated`);
