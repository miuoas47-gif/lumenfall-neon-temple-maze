// Lumenfall — entrypoint for the make.fun program/v1 grader (node22).
// Reads the self-contained game shipped beside this file (game.html,
// resolved from this module's own location, never the working directory)
// and writes it out as index.html in MAKEFUN_OUTPUT_DIR (or /output).
// No network, no randomness, no clock: two runs are byte-identical.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const gameUrl = new URL("./game.html", import.meta.url);
const html = readFileSync(gameUrl);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/index.html", html);

console.log("Lumenfall: wrote index.html (" + html.length + " bytes) to " + outDir);
