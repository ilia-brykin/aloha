import pluginJs from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import groupImportsPlugin from "eslint-plugin-import-group";
import pluginVue from "eslint-plugin-vue";
import vuePug from "eslint-plugin-pug-vue";
import globals from "globals";

import projectRules from "../eslint.rules.mjs";

export default [
  {
    ignores: ["dist/**", "public/**", "assets/**"],
  },
  {
    files: ["**/*.{js,mjs,cjs,vue}"],
    plugins: {
      "@stylistic": stylistic,
      "group-imports": groupImportsPlugin,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  pluginJs.configs.recommended,
  ...pluginVue.configs["flat/recommended"],
  {
    rules: {
      ...projectRules,
      // Stylistic 6 replaces these legacy rules with list-style.
      "@stylistic/array-bracket-newline": "off",
      "@stylistic/array-bracket-spacing": "off",
      "@stylistic/array-element-newline": "off",
      "@stylistic/function-paren-newline": "off",
      "@stylistic/object-curly-spacing": "off",
      "@stylistic/object-property-newline": "off",
      "@stylistic/list-style": "warn",
    },
  },
  // Apply Pug's parser and compatibility guards after the shared Vue rules.
  ...vuePug.configs.recommended,
  {
    files: ["**/*.vue"],
    rules: {
      // Keep external template references on one line: <template lang="pug" src="...">.
      "vue/max-attributes-per-line": ["warn", { singleline: 2 }],
      "vue-pug/no-pug-control-flow": "warn",
    },
  },
];
