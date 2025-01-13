// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

const ALIASES = {
  crypto: 'react-native-quick-crypto',
};

const { resolver } = config;

config.resolver = {
  ...config.resolver,
  unstable_enablePackageExports: true,
  unstable_conditionNames: ['require', 'react-native'],
  assetExts: resolver.assetExts.filter(ext => ext !== 'svg'),
  sourceExts: [...resolver.sourceExts, 'svg'],
  extraNodeModules: {
    ...require('node-libs-react-native'),
    ...require('expo-crypto-polyfills'),
  },
  resolveRequest: (context, moduleName, platform) => {
    // https://docs.expo.dev/guides/customizing-metro/#aliases
    try {
      return context.resolveRequest(
        context,
        // Use an alias if one exists.
        ALIASES[moduleName] ?? moduleName,
        platform,
      );
    } catch (error) {
      if (moduleName.endsWith('.js')) {
        const tsModuleName = moduleName.replace(/\.js$/, '.ts');
        return context.resolveRequest(context, tsModuleName, platform);
      }
      throw error;
    }
  },
};

module.exports = config;
