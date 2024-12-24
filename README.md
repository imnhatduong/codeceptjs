# Defi App

## Table of Contents

- [Getting Started](#getting-started)
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Usage](#usage)
- [Learn more](#learn-more)

## Getting started

1. **Prerequisites**

   Before installing with `yarn install`, you must set up a Github token to install internal packages:

   - Visit https://github.com/settings/tokens

   - Create a classic token with `read:packages`

   - Inside ~/.npmrc, add

   ```bash
   //npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Start the app**

   ```bash
    yarn start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

## Features

- **Linting & Formatting:** ESLint and Prettier for code quality.
- **Testing:** Setup with Jest and React Native Testing Library.
- **Storybook:** Storybook configured.

## Folder Structure

```
react-native-expo-boilerplate
├── .storybook             # Storybook configuration
├── src
│   ├── assets             # Assets (images, fonts, etc.)
│   ├── components         # Reusable components with unit tests and storybook
│   ├── configs            # Configuration files for various services and settings
│   ├── constants          # Constant values used throughout the app
│   ├── hooks              # Custom hooks
│   ├── interfaces         # TypeScript interfaces and types
│   ├── navigation         # Navigation configuration
│   ├── screens            # Screen components
│   ├── services           # API services
│   └── utils              # Utility functions
├── .eslintrc.js           # ESLint configuration
├── .prettierrc.js         # Prettier configuration
├── App.js                 # Main App entry point
├── app.json               # App configuration
├── babel.config.js        # Babel configuration
├── jest-setup.ts          # Jest additional setup
├── jest.config.js         # Jest configuration
├── package.json           # Project dependencies
├── test-utils.tsx         # Setup custom render for testing library
└── tsconfig.json          # TypeScript configuration file
```

## Usage

### Running on Android

```bash
yarn android
```

### Running on iOS

```bash
yarn ios
```

To run on specific simulator

1. Start the simulator.
2. Start the app
   ```bash
   yarn start
   ```
3. Press `i` to run the app on the opened simulator

### Running Storybook

- Change the `EXPO_PUBLIC_ENABLE_STORYBOOK` to `true` in the `.env` file.
- Start the app
  ```bash
  yarn start
  ```

### Environment

- Create an `.env` file in the root directory with environment values.

### Unit test

- The project is configured with `@testing-library/react-native` for unit testing.
- A custom render function is set up in the `test-utils.tsx` file.
- If you add a new provider to the project, include it in the customRender function to make it available for unit tests.

### Debugging

- From React Native `v0.74.0` onwards, Flipper has been removed from the default React Native template. This change means that developers will need to adopt alternative tools for debugging and performance monitoring. Recommended alternatives include: [Reactotron](https://docs.infinite.red/reactotron/), [React Devtools](https://reactnative.dev/docs/react-devtools), [Native Debuggers](https://reactnative.dev/docs/native-debugging)

### Building for Development

- [Expo documentation](https://docs.expo.dev/develop/development-builds/create-a-build/)

### Building for Release

- [Expo documentation](https://docs.expo.dev/build/setup/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.
