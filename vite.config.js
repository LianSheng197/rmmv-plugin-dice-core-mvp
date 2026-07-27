import { defineConfig } from "vite";
import { pluginVersion, readPluginHeader } from "./scripts/plugin-meta.mjs";

const pluginHeader = readPluginHeader();

export default defineConfig(({ mode }) => ({
  define: {
    __DICE_CORE_DEV__: JSON.stringify(mode === "dev"),
    __DICE_CORE_VERSION__: JSON.stringify(pluginVersion)
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    minify: false,
    sourcemap: mode === "dev" ? "inline" : false,
    reportCompressedSize: false,
    rollupOptions: {
      input: "src/index.ts",
      output: {
        entryFileNames: "DiceCore.js",
        format: "iife",
        name: "DiceCore",
        banner: pluginHeader,
        inlineDynamicImports: true
      }
    }
  }
}));
