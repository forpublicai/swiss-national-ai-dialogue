import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  setupFiles: ["<rootDir>/__tests__/integration/polyfills.ts"],
  maxWorkers: 1,
  roots: ["<rootDir>/__tests__", "<rootDir>/deliberations"],
  testMatch: ["**/*.test.ts", "**/*.test.tsx"],
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: {
          jsx: "react-jsx",
        },
      },
    ],
  },
  moduleNameMapper: {
    "\\.(css|scss|sass)$": "<rootDir>/__tests__/mocks/style-stub.js",
    "\\.svg$": "<rootDir>/__tests__/mocks/svg-stub.js",
    "^next/font/local$": "<rootDir>/__tests__/mocks/next-font.js",
    "^@/(.*)$": "<rootDir>/$1",
  },
};

export default config;
