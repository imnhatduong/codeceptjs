exports.config = {
  tests: './e2e/tests/**/*_test.ts',
  output: './e2e/output',
  helpers: {
    Appium: {
      app: 'ios/build/Build/Products/Debug-iphonesimulator/mobile-app.app',
      platform: 'iOS',
      device: 'emulator',
      desiredCapabilities: {
        platformName: 'iOS',
        platformVersion: '18.2', // Adjust to your desired iOS version
        deviceName: 'iPhone 16', // Adjust to your desired device
        app: 'ios/build/Build/Products/Debug-iphonesimulator/mobile-app.app',
        automationName: 'XCUITest',
      },
    },
  },
  include: {
    I: './steps_file.ts',
  },
  bootstrap: null,
  mocha: {},
  name: 'mobile-app',
  plugins: {
    screenshotOnFail: {
      enabled: true,
    },
  },
};
