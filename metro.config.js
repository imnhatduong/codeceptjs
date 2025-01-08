// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

const ALIASES = {
  crypto: 'react-native-quick-crypto',
};

config.resolver = {
  ...config.resolver,
  unstable_enablePackageExports: true,
  unstable_conditionNames: ['require', 'react-native'],
  resolveRequest: (context, moduleName, platform) => {
    // https://docs.expo.dev/guides/customizing-metro/#aliases
    return context.resolveRequest(
      context,
      // Use an alias if one exists.
      ALIASES[moduleName] ?? moduleName,
      platform,
    );
  },
};

module.exports = config;
