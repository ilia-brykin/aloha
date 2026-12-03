import {
  defineConfig,
} from "vite";
import {
  fileURLToPath,
} from "node:url";

/*
 * ES build: one file per source module (the bundler of the project removes what is not used)
 * and the dependencies stay imports, so the project has one copy of lodash-es, axios etc.
 * The self-contained UMD build is in vite.umd.config.mjs.
 */
export default defineConfig({
  build: {
    lib: {
      entry: {
        "aloha-vue.es": fileURLToPath(new URL("./src/index.js", import.meta.url)),
      },
      formats: ["es"],
    },
    rolldownOptions: {
      external: [
        /^(vue|lodash-es|axios|dompurify|@floating-ui\/vue)(\/.*)?$/,
      ],
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
      },
    },
  },
});
