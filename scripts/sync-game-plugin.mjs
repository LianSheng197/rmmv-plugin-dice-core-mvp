import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const sourcePath = resolve("dist/DiceCore.js");
const gamePluginDir = process.env.DICE_CORE_GAME_PLUGIN_DIR;

if (!gamePluginDir) {
  console.warn(
    "DICE_CORE_GAME_PLUGIN_DIR is not set, skip game plugin sync."
  );
  process.exit(0);
}

const targetPath = resolve(gamePluginDir, "DiceCore.js");

if (!existsSync(sourcePath)) {
  throw new Error(`Build output not found: ${sourcePath}`);
}

if (!existsSync(gamePluginDir)) {
  console.warn(
    `Game plugin directory not found, skip sync: ${gamePluginDir}`
  );
  process.exit(0);
}

mkdirSync(dirname(targetPath), { recursive: true });
copyFileSync(sourcePath, targetPath);
console.log(`Synced game plugin: ${targetPath}`);
