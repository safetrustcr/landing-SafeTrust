module.exports = {
  root: true,
  ignorePatterns: ["dist/", ".astro/", "node_modules/"],
  env: {
    browser: true,
    es2022: true,
    node: true,
  },
  extends: ["eslint:recommended", "plugin:astro/recommended"],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  globals: {
    Astro: "readonly",
  },
  rules: {
    "no-unused-vars": "warn",
  },
  overrides: [
    {
      files: ["*.astro", "**/*.astro"],
      parser: "astro-eslint-parser",
      parserOptions: {
        parser: "@typescript-eslint/parser",
        extraFileExtensions: [".astro"],
      },
      // Lint <script> tags as TypeScript (Astro scripts are TS by default)
      processor: "astro/client-side-ts",
    },
    {
      // Virtual files that the processor extracts from <script> tags
      files: ["**/*.astro/*.ts", "*.astro/*.ts"],
      parser: "@typescript-eslint/parser",
      parserOptions: {
        sourceType: "module",
      },
      rules: {
        // TS handles undefined identifiers (DOM types, globals)
        "no-undef": "off",
      },
    },
    {
      files: ["**/*.jsx"],
      extends: ["plugin:react/recommended", "plugin:react/jsx-runtime"],
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      settings: {
        react: {
          version: "detect",
        },
      },
      rules: {
        "react/prop-types": "off",
      },
    },
  ],
};
