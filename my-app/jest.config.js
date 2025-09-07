export default {
  testEnvironment: "jsdom", // محیط مرورگر برای React
  setupFilesAfterEnv: ["<rootDir>/src/test/setupTests.js"], // load matchers مثل toBeInTheDocument
  moduleFileExtensions: ["js", "jsx", "json"],
}

