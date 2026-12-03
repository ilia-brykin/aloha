import pluginVue from "eslint-plugin-vue";

import globals from "globals";
import groupImportsPlugin from "eslint-plugin-import-group";
import pluginJs from "@eslint/js";
import pluginVitest from "@vitest/eslint-plugin";
import pluginVuePug from "eslint-plugin-vue-pug";
import projectRules from "./eslint.rules.mjs";
import stylistic from "@stylistic/eslint-plugin";


/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    files: [
      "**/*.{js,mjs,cjs,vue}",
    ],
    // vite.config.mjs
    plugins: {
      "@stylistic": stylistic,
      "vue-pug": pluginVuePug,
      "group-imports": groupImportsPlugin,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        __dirname: false,
        module: false,
        require: false,
        Buffer: false,
      },
    },
  },
  pluginJs.configs.recommended,
  ...pluginVue.configs["flat/recommended"],
  // importPlugin.flatConfigs.recommended,
  {
    rules: {
      ...pluginVuePug.configs["vue3-recommended"].rules,

      ...projectRules,
    },
  },
  // Vitest
  {
    // update this to match your test files
    files: ["**/*.spec.js", "**/*.test.js"],
    plugins: { vitest: pluginVitest },
    languageOptions: {
      globals: pluginVitest.environments.env.globals,
    },
    rules: {
      ...pluginVitest.configs.recommended.rules,
      "vitest/no-disabled-tests": "warn",
      "vitest/no-focused-tests": "error",
      "vitest/no-identical-title": "error",
      "vitest/prefer-to-have-length": "warn",
      "vitest/valid-expect": "error",
    },
  },
];
