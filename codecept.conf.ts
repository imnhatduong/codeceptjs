import { setHeadlessWhen, setCommonPlugins } from '@codeceptjs/configure';

// turn on headless mode when running with HEADLESS=true environment variable
// export HEADLESS=true && npx codeceptjs run
setHeadlessWhen(process.env.HEADLESS);

// enable all common plugins https://github.com/codeceptjs/configure#setcommonplugins
setCommonPlugins();

export const config: CodeceptJS.MainConfig = {
  tests: './e2e/tests/**/*_test.ts',
  output: './e2e/output',
  helpers: {
    Appium: {
      url: 'http://127.0.0.1:4723',
      app: '/Users/nhatduong/Library/Developer/Xcode/DerivedData/Defi-gkqjcbetfclextafyzlmubtlugfl/Build/Products/Debug-iphonesimulator/Defi.app',
      platform: 'iOS',
      device: 'iPhone 16 Pro',
      desiredCapabilities: {
        platformName: 'iOS',
        platformVersion: '18.2',
        deviceName: 'iPhone 16 Pro',
        app: '/Users/nhatduong/Library/Developer/Xcode/DerivedData/Defi-gkqjcbetfclextafyzlmubtlugfl/Build/Products/Debug-iphonesimulator/Defi.app',
        automationName: 'XCUITest',
        waitForQuiescence: false,
      },
    },
  },
  include: {
    I: './steps_file.ts',
  },
  name: 'mobile-app',
  plugins: {
    screenshotOnFail: {
      enabled: true,
    },
    retryFailedStep: {
      enabled: true,
    },
    tryTo: {
      enabled: true,
    },
    retryTo: {
      enabled: true,
    },
  },
  stepTimeout: 30000,
  stepTimeoutOverride: [
    {
      pattern: 'wait.*',
      timeout: 30000,
    },
    {
      pattern: 'amOnPage',
      timeout: 30000,
    },
  ],
};
