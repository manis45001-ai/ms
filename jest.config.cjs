module.exports = {
  testEnvironment: "node",
  roots: ["<rootDir>"],
  testMatch: [
    "**/*.auto.test.js",
    "**/*.auto.test.ts",
    "**/*.auto.test.jsx",
    "**/*.auto.test.tsx",
  ],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
    
    
  },
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },
  transformIgnorePatterns: [
    "/node_modules/",
  ],
  collectCoverage: true,
  coverageReporters: ["json-summary", "text"],
  coverageDirectory: "<rootDir>/coverage",
  maxWorkers: "50%",
};