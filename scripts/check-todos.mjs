// Lists every unconfirmed placeholder: todo("...") in content/ and lib/.
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const dirs = ["content", "app", "components"];
let n = 0;
for (const dir of dirs) {
  for (const f of await readdir(dir, { recursive: true })) {
    if (!/\.(ts|tsx)$/.test(f)) continue;
    const lines = (await readFile(join(dir, f), "utf8")).split("\n");
    lines.forEach((l, i) => {
      for (const m of l.matchAll(/(?:todo\(|__todo:\s*)"([^"]+)"/g)) {
        n++;
        console.log(`${join(dir, f)}:${i + 1}  ${m[1]}`);
      }
    });
  }
}
console.log(`\n${n} placeholder${n === 1 ? "" : "s"} to fill in.`);
