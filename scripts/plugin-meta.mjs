import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const VERSION_TOKEN = "__DICE_CORE_VERSION__";
const packageJson = JSON.parse(readFileSync(resolve("package.json"), "utf8"));

export const pluginVersion = String(packageJson.version || "").trim();

if (!pluginVersion) {
  throw new Error("package.json must define a non-empty version");
}

export function readPluginHeader() {
  const template = readFileSync(resolve("src/plugin-header.txt"), "utf8");
  if (!template.includes(VERSION_TOKEN)) {
    throw new Error(`src/plugin-header.txt must contain ${VERSION_TOKEN}`);
  }
  return template.replaceAll(VERSION_TOKEN, pluginVersion);
}
