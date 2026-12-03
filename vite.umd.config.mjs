import {
  defineConfig,
} from "vite";
import {
  fileURLToPath,
} from "node:url";

/*
 * UMD build for <script> and require(): one file, only vue is external.
 * Runs after vite.lib.config.mjs, which cleans dist.
 */
export default defineConfig({
  build: {
    emptyOutDir: false,
    lib: {
      entry: fileURLToPath(new URL("./src/index.js", import.meta.url)),
      name: "AlohaVue",
      formats: ["umd"],
      fileName: () => "aloha-vue.umd.js",
    },
    rolldownOptions: {
      external: [
        "vue",
      ],
      output: {
        globals: {
          vue: "Vue",
        },
      },
    },
  },
});
