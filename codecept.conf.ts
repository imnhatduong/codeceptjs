exports.config = {
  output: "./output",
  helpers: {
    Playwright: {
      browser: "chromium",
      url: "http://localhost",
      show: true,
      waitForNavigation: "domcontentloaded",
      waitForTimeout: 60000, // Increased to 60 seconds
      navigationTimeout: 60000, // Add explicit navigation timeout
      windowSize: "1200x900",
    },
    JSONResponse: {},
    REST: {
      endpoint: "https://jsonplaceholder.typicode.com",
    },
    TodoHelper: {
      require: "./helpers/todo_helper.ts",
    },
  },
  include: {
    I: "./steps_file",
  },
  mocha: {},
  bootstrap: null,
  timeout: null,
  teardown: null,
  hooks: [],
  gherkin: {
    features: "./features/*.feature",
    steps: ["./step_definitions/steps.ts"],
  },
  plugins: {
    screenshotOnFail: {
      enabled: true,
    },
    retryFailedStep: {
      enabled: true,
    },
    coverage: {
      enabled: true,
      coverageDir: "output/coverage",
      reporters: ["html", "lcov"],
    },
    tryTo: {
      enabled: true,
    },
    retryTo: {
      enabled: true,
    },
    eachElement: {
      enabled: true,
    },
    pauseOnFail: {},
  },
  stepTimeout: 0,
  stepTimeoutOverride: [
    {
      pattern: "wait.*",
      timeout: 0,
    },
    {
      pattern: "amOnPage",
      timeout: 0,
    },
  ],
  tests: "./tests/**/*_test.ts",
  name: "codeceptjs-training",
};
