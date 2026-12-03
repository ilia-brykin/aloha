import fs from "node:fs";
import path from "node:path";
import {
  defineConfig,
} from "vite";
import {
  fileURLToPath,
} from "node:url";

/*
 * Translations as separate files, so they are not part of the main bundle (see scripts/build-i18n.mjs).
 * Runs after vite.lib.config.mjs, which cleans dist.
 *   aloha-vue/i18n/de    all components, one language
 *   aloha-vue/i18n/all   { ar, de, … } and default export with all languages
 */
const SRC_DIR = fileURLToPath(new URL("./src", import.meta.url));
const LANGUAGES_DIR = path.join(SRC_DIR, "i18n", "languages");
const ENTRY = {
  all: path.join(SRC_DIR, "i18n", "allLanguages.js"),
  ...Object.fromEntries(
    fs.readdirSync(LANGUAGES_DIR)
      .filter(file => file.endsWith(".js"))
      .map(file => [path.basename(file, ".js"), path.join(LANGUAGES_DIR, file)]),
  ),
};

export default defineConfig({
  build: {
    outDir: "dist/i18n",
    // dist/i18n also has the modules of src/i18n from vite.lib.config.mjs (loadI18n etc.): do not clean
    emptyOutDir: false,
    lib: {
      entry: ENTRY,
      formats: ["es"],
      fileName: (format, entryName) => `${ entryName }.js`,
    },
  },
});
