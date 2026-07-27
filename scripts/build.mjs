import { existsSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const bin = (name) => resolve(
  "node_modules",
  ".bin",
  process.platform === "win32" ? `${name}.cmd` : name
);

const mode = process.argv[2] === "dev" ? "dev" : "production";
const outputPath = resolve("dist/DiceCore.js");
const temporaryPath = resolve("dist/.DiceCore.es5.js");
const babelArgs = [
  outputPath,
  "--out-file", temporaryPath
];

if (mode === "dev") {
  babelArgs.push("--source-maps", "inline");
}

const steps = [
  [bin("vite"), ["build", "--mode", mode]],
  [bin("babel"), babelArgs]
];

if (mode === "production") {
  steps.push([bin("terser"), [
    temporaryPath,
    "--compress",
    "--mangle",
    "--output", outputPath
  ]]);
} else {
  steps.push([process.execPath, [
    "scripts/promote-dev-build.mjs",
    temporaryPath,
    outputPath
  ]]);
}

steps.push([process.execPath, ["scripts/postbuild.mjs"]]);
steps.push([process.execPath, ["scripts/sync-game-plugin.mjs"]]);

try {
  for (const [command, args] of steps) {
    const result = spawnSync(command, args, { stdio: "inherit" });
    if (result.error) throw result.error;
    if (result.status !== 0) process.exit(result.status ?? 1);
  }
} finally {
  if (existsSync(temporaryPath)) {
    unlinkSync(temporaryPath);
  }
}
