import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint"; // 通过 typescript-eslint 工具链，ESLint 可以完全理解并检查 TypeScript 代码，甚至利用其类型信息进行更深层的分析
import pluginReact from "eslint-plugin-react"; // 为 React 项目提供了专门的规则
import reactHooks from "eslint-plugin-react-hooks";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["src/**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { js },
    extends: ["js/recommended"], // "js/recommended" 配置确保所有在 规则页面 上标记为推荐的规则都将被启用
    languageOptions: { globals: globals.browser },
  },
  // {
  // 	rules: { // 通过使用 rules 键定义新对象来单独配置规则
  // 		"no-unused-vars": "warn", // 名称"no-unused-vars" 和 "no-undef" 是 ESLint 中 规则 的名称。
  // 		"no-undef": "warn", //第一个值是规则的错误级别, 可以是："off"或0-关闭规则, "warn"或1-将规则作为警告打开(不影响退出代码), "error"或2-打开规则作为错误(退出代码将为1)
  // 	},
  // },
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  reactHooks.configs.flat.recommended,
  eslintConfigPrettier,
]);

// Use a quoted glob or direct directory target:
// npx eslint "src/**/*.{js,jsx,ts,tsx}"
// or npx eslint src --ext .js,.jsx,.ts,.tsx

// Why this works
// eslint.config.mts already configures src/**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}
// src/** is unreliable in zsh because the shell expands directories before ESLint sees them
// quoting the glob or using src --ext ... ensures ESLint checks all matching files

// If you want to lint the whole repo instead of only src, replace src with ..
