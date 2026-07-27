import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { readPluginHeader } from "./plugin-meta.mjs";

const outputPath = resolve("dist/DiceCore.js");
const header = readPluginHeader().trimEnd();
const output = readFileSync(outputPath, "utf8")
  .replace(/^\/\*:[\s\S]*?\*\/\s*/, "");

writeFileSync(outputPath, `${header}\n${output}`);
