import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // TypeScript 相关规则 - Enable stricter TypeScript rules
      "@typescript-eslint/no-explicit-any": "warn", // Warn on explicit any usage
      "@typescript-eslint/no-unused-vars": "warn", // Warn on unused variables
      "@typescript-eslint/no-non-null-assertion": "warn", // Warn on non-null assertions
      "@typescript-eslint/ban-ts-comment": "warn", // Warn on @ts-ignore comments
      "@typescript-eslint/prefer-as-const": "warn", // Suggest using as const
      
      // React 相关规则
      "react-hooks/exhaustive-deps": "warn", // Warn on missing dependencies in hooks
      "react/no-unescaped-entities": "warn", // Warn on unescaped entities
      "react/display-name": "warn", // Warn on missing display names
      "react/prop-types": "off", // Not needed with TypeScript
      
      // Next.js 相关规则
      "@next/next/no-img-element": "warn", // Suggest using next/image
      "@next/next/no-html-link-for-pages": "warn", // Suggest using next/link
      
      // 一般JavaScript规则 - Enable important JavaScript rules
      "prefer-const": "warn",  // Suggest using const instead of let
      "no-unused-vars": "warn", // Warn on unused variables
      "no-console": "warn", // Warn on console usage
      "no-debugger": "error", // Error on debugger statements
      "no-empty": "warn", // Warn on empty blocks
      "no-irregular-whitespace": "warn", // Warn on irregular whitespace
      "no-case-declarations": "warn", // Warn on case declarations
      "no-fallthrough": "warn", // Warn on switch fallthrough
      "no-mixed-spaces-and-tabs": "error", // Error on mixed spaces and tabs
      "no-redeclare": "warn", // Warn on variable redeclaration
      "no-undef": "error", // Error on undefined variables
      "no-unreachable": "warn", // Warn on unreachable code
      "no-useless-escape": "warn", // Warn on useless escapes
    },
  },
];

export default eslintConfig;
