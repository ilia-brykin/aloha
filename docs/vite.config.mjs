import vue from "@vitejs/plugin-vue";

import eslintPlugin from "vite-plugin-eslint2";
import fs from "fs";
import path from "path";
import {
  defineConfig,
} from "vite";
import {
  viteStaticCopy,
} from "vite-plugin-static-copy";


const isDevelopment = process.env.DEV === "true";
const docsRoot = import.meta.dirname;

export default defineConfig({
  base: isDevelopment ? "/" : "/aloha/",
  plugins: [
    vue(),
    // GitHub Pages answers an unknown path (/aloha/input-tags) with 404.html: the same app opens the page (after the build, static copy is too early)
    {
      name: "aloha-docs-404",
      apply: "build",
      closeBundle() {
        const DIST = path.resolve(docsRoot, "dist");
        fs.copyFileSync(path.join(DIST, "index.html"), path.join(DIST, "404.html"));
      },
    },
    eslintPlugin({
      overrideConfigFile: path.resolve(docsRoot, "eslint.config.mjs"),
      cache: false,
      include: [
        "src/**/*.js",
        "src/**/*.vue",
        "../src/**/*.js",
      ],
    }),
    viteStaticCopy({
      targets: [
        {
          src: "assets",
          dest: "./",
        },
        // Docs for AI agents (npm run build-llms), AGENTS.md, llms.txt and llms-full.txt are in public/
        {
          src: "../llms",
          dest: "./",
        },
      ],
    }),
  ],
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
      },
    },
  },
  resolve: {
    alias: {
      // before "aloha-vue": the subpaths of the package (see exports in package.json)
      "aloha-vue/i18n/all": path.resolve(docsRoot, "../src/i18n/allLanguages.js"),
      "aloha-vue/i18n": path.resolve(docsRoot, "../src/i18n/languages"),
      "aloha-vue": path.resolve(docsRoot, "../src/index.js"),
      axios: path.resolve(docsRoot, "node_modules/axios"),
      fecha: path.resolve(docsRoot, "node_modules/fecha"),
      "lodash-es": path.resolve(docsRoot, "node_modules/lodash-es"),
      moment: path.resolve(docsRoot, "node_modules/moment"),
      vue: path.resolve(docsRoot, "node_modules/vue"),
      dompurify: path.resolve(docsRoot, "node_modules/dompurify"),
      "@floating-ui/vue": path.resolve(docsRoot, "node_modules/@floating-ui/vue"),
    },
  },
  server: {
    port: 9000,
    strictPort: true,
    open: false,
    hmr: true,
    fs: {
      allow: [
        "./",
        "../src", // Allow access to src
      ],
    },
  },
  build: {
    outDir: "dist",
    rolldownOptions: {
      output: {
        entryFileNames: "bundle.[name].[hash].js",
        chunkFileNames: "chunk.[name].[hash].js",
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("lodash")) {
              return "vendor-lodash";
            }
            return "vendor";
          }
          if (id.includes("ar.json")) {
            return "translations-ar";
          }
          if (id.includes("de.json")) {
            return "translations-de";
          }
          if (id.includes("en.json")) {
            return "translations-en";
          }
          if (id.includes("es.json")) {
            return "translations-es";
          }
          if (id.includes("fr.json")) {
            return "translations-fr";
          }
          if (id.includes("hr.json")) {
            return "translations-hr";
          }
          if (id.includes("it.json")) {
            return "translations-it";
          }
          if (id.includes("nl.json")) {
            return "translations-nl";
          }
          if (id.includes("pl.json")) {
            return "translations-pl";
          }
          if (id.includes("ru.json")) {
            return "translations-ru";
          }
          if (id.includes("uk.json")) {
            return "translations-uk";
          }

          return null;
        },
      },
    },
  },
});
