import { existsSync, readdirSync } from "node:fs";

import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import jsxA11y from "eslint-plugin-jsx-a11y";
import { defineConfig, globalIgnores } from "eslint/config";

const SOURCES = "**/*.{ts,tsx}";

const noParentImports = {
  group: ["..", "../*"],
  message: "Use the @/ alias. Relative imports are only for the same folder.",
};

// A later block replaces the rule options of an earlier one, so every block
// has to repeat noParentImports.
const restrictImports = (files, ...patterns) => ({
  files,
  rules: {
    "no-restricted-imports": ["error", { patterns: [noParentImports, ...patterns] }],
  },
});

const features = existsSync("src/features") ? readdirSync("src/features") : [];

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // eslint-config-next already registers the jsx-a11y plugin; only add its rules.
  { files: ["**/*.{jsx,tsx}"], rules: jsxA11y.flatConfigs.recommended.rules },

  restrictImports([SOURCES]),
  restrictImports([`src/{components,content,i18n,lib}/${SOURCES}`], {
    regex: "^@/(app|features)(/|$)",
    message: "Shared code cannot depend on app/ or features/.",
  }),
  ...features.map((feature) =>
    restrictImports([`src/features/${feature}/${SOURCES}`], {
      regex: `^@/(app(/|$)|features/(?!${feature}(/|$)))`,
      message: "A feature cannot import from app/ or from another feature.",
    }),
  ),

  prettier,
  globalIgnores([
    ".next/**",
    ".open-next/**",
    ".wrangler/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "playwright-report/**",
  ]),
]);
