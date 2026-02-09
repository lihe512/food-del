import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import prettierPlugin from "eslint-plugin-prettier"; // 1. 引入 Prettier 插件
import eslintConfigPrettier from "eslint-config-prettier"; // 2. 引入解决冲突的配置
import simpleImportSort from "eslint-plugin-simple-import-sort"; // 3. 引入自动排序插件

export default [
  { ignores: ["dist"] }, // globalIgnores 的简写方式
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: "latest",
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    // 注册插件
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      prettier: prettierPlugin, // 注册 Prettier
      "simple-import-sort": simpleImportSort, // 注册排序插件
    },
    // 规则配置
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,

      // React Refresh 默认规则
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],

      // --- 👇 新增的规则在这里 👇 ---

      // 1. 开启 Prettier 规则：不符合格式的代码直接报错
      "prettier/prettier": "error",

      // 2. 开启自动排序 import：保存时自动把 React 放最上面
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",

      // 3. 这里的 varsIgnorePattern 允许你写 _ 开头的变量不报错
      "no-unused-vars": ["warn", { varsIgnorePattern: "^[A-Z_]" }],
    },
  },
  // 放在最后：关闭所有和 Prettier 冲突的 ESLint 格式化规则
  eslintConfigPrettier,
];
