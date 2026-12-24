import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";
import vitest from "@vitest/eslint-plugin";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    files: ["tests/**"],
    ...vitest.configs.recommended,
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
