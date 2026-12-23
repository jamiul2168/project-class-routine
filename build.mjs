// src/ -> site/ :  npm install  (ekbar),  tarpor  npm run build
import { readdir, readFile, writeFile } from "node:fs/promises";
import { transform } from "esbuild";
import { minify } from "html-minifier-terser";

for (const f of await readdir("src/js")) {
  if (!f.endsWith(".ts")) continue;
  const out = await transform(await readFile(`src/js/${f}`, "utf8"), { loader: "ts", minify: true, target: "es2020", charset: "utf8", legalComments: "none" });
  await writeFile(`site/js/${f.replace(/\.ts$/, ".js")}`, out.code);
}
for (const f of await readdir("src/html")) {
  const out = await minify(await readFile(`src/html/${f}`, "utf8"), { collapseWhitespace: true, conservativeCollapse: true, removeComments: true, minifyJS: true, minifyCSS: true });
  await writeFile(`site/${f}`, out);
}
console.log("Build shesh: site/ update hoyeche");
