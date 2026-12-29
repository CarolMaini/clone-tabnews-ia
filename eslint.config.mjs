import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";
import vitest from "@vitest/eslint-plugin";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    files: ["**/*.{js,mjs,cjs}"],
    ...js.configs.recommended,
  },
  {
    files: ["tests/**"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "@typescript-eslint/no-unused-vars": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: "Não use mocks nos testes.",
          doMock: "Não use mocks nos testes.",
          fn: "Não use mocks nos testes.",
          mockObject: "Não use mocks nos testes.",
          spyOn: "Não use spies ou mocks nos testes.",
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
