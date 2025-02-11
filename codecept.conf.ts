import { setHeadlessWhen, setCommonPlugins } from "@codeceptjs/configure";
// turn on headless mode when running with HEADLESS=true environment variable
// export HEADLESS=true && npx codeceptjs run
setHeadlessWhen(process.env.HEADLESS);

// enable all common plugins https://github.com/codeceptjs/configure#setcommonplugins
setCommonPlugins();

export const config: CodeceptJS.MainConfig = {
  tests: "./tests/**/*_test.ts",
  output: "./output",
  helpers: {
    Playwright: {
      browser: "chromium",
      url: "http://localhost",
      show: true,
      waitForNavigation: "domcontentloaded",
      waitForTimeout: 5000,
      windowSize: "1200x900",
    },
    JSONResponse: {},
    REST: {
      endpoint: "https://jsonplaceholder.typicode.com",
    },
  },
  include: {
    I: "./steps_file",
  },
  plugins: {
    retryFailedStep: {
      enabled: true,
    },
    screenshotOnFail: {
      enabled: true,
    },
    coverage: {
      enabled: true,
      coverageDir: "output/coverage", // Directory to store coverage reports
      reporters: ["html", "lcov"], // Report formats
    },
  },
  name: "codeceptjs-training",
};
