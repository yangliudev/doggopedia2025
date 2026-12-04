/** @type {import('jest').Config} */
module.exports = {
  preset: "jest-expo",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "^@assets/(.*)$": "<rootDir>/assets/$1",
  },
  testPathIgnorePatterns: ["/node_modules/", "<rootDir>/android/"],
  collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/app/**", "!src/**/*.d.ts"],
};
