import { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { TamaguiProvider } from 'tamagui';
import { QueryClientProvider } from '@tanstack/react-query';
import {
  useFonts,
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope';
import * as SplashScreen from 'expo-splash-screen';
import { useShallow } from 'zustand/react/shallow';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Navigation
import { Navigation } from './src/navigation';

// Themes
import { config } from '@/themes';

// Logic
import { dynamicClient } from '@/services/dynamic/client';
import { useAuthStore } from '@/stores';

// Interfaces
import { BiometricPermission } from '@/interfaces';

import { ENV } from '@/constants';
import { DefiAppSDK } from '@defi-app/sdk';
import { queryClient } from '@/configs';

// Temporary test import
export const defiSdk = new DefiAppSDK({
  apiUrl: ENV.API_ENDPOINT,
  environment: 'dev',
  rpId: '', // Not relevant
});

// To demo it working
defiSdk.getSupportedChains().then(console.log);

SplashScreen.preventAutoHideAsync();

// Set the animation options
SplashScreen.setOptions({
  duration: 1000,
  fade: true,
});

if (ENV.ENVIRONMENT === 'development') {
  require('./ReactotronConfig');
}

const App = () => {
  const [loaded, error] = useFonts({
    'Manrope-Regular': Manrope_400Regular,
    'Manrope-Medium': Manrope_500Medium,
    'Manrope-SemiBold': Manrope_600SemiBold,
    'Manrope-Bold': Manrope_700Bold,
  });
  const [appIsReady, setAppIsReady] = useState(false);
  const [
    isAuthenticated,
    isPassedBiometric,
    biometricType,
    biometricPermission,
    validateBiometric,
  ] = useAuthStore(
    useShallow(state => [
      state.isAuthenticated,
      state.isPassedBiometric,
      state.biometricType,
      state.biometricPermission,
      state.validateBiometric,
    ]),
  );

  useEffect(() => {
    async function prepare() {
      if (
        isAuthenticated &&
        biometricPermission === BiometricPermission.GRANTED &&
        biometricType
      ) {
        await validateBiometric(biometricType);
      }
    }

    prepare();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  useEffect(() => {
    if (isPassedBiometric) {
      setAppIsReady(true);
      SplashScreen.hide();
    }
  }, [isPassedBiometric, loaded]);

  if (!loaded && !error && !appIsReady) {
    return null;
  }

  return (
    <>
      <dynamicClient.reactNative.WebView />

      <TamaguiProvider config={config}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="transparent"
          translucent={true}
        />
        <QueryClientProvider client={queryClient}>
          <GestureHandlerRootView>
            <Navigation onReady={SplashScreen.hideAsync} />
          </GestureHandlerRootView>
        </QueryClientProvider>
      </TamaguiProvider>
    </>
  );
};

export default App;
