exports.config = {
  tests: './e2e/tests/**/*_test.ts',
  output: './e2e/output',
  helpers: {
    Appium: {
      url: 'http://127.0.0.1:4723', // Specify the Appium server URL
      app: '/Users/nhatduong/Library/Developer/Xcode/DerivedData/Defi-gkqjcbetfclextafyzlmubtlugfl/Build/Products/Debug-iphonesimulator/Defi.app',
      platform: 'iOS',
      device: 'iPhone 16 Pro', // Specify a valid device name here
      desiredCapabilities: {
        platformName: 'iOS',
        platformVersion: '18.2', // Ensure this is the correct iOS version
        deviceName: 'iPhone 16 Pro', // Corrected device name
        app: '/Users/nhatduong/Library/Developer/Xcode/DerivedData/Defi-gkqjcbetfclextafyzlmubtlugfl/Build/Products/Debug-iphonesimulator/Defi.app',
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
