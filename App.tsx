import 'react-native-get-random-values';
import { useEffect } from 'react';
import { LogBox, StatusBar } from 'react-native';
import { TamaguiProvider } from 'tamagui';
import { QueryClientProvider } from '@tanstack/react-query';
import { DialogBase } from '@/components';
import {
  useFonts,
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';

// Navigation
import { Navigation } from './src/navigation';

// Themes
import { config } from '@/themes';

// Logic
import { dynamicClient } from '@/services';
import { queryClient } from '@/configs';
import { useBiometric, useInitialize } from '@/hooks';

// Constants
import { ENV } from '@/constants';
import { SafeAreaProvider } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

// Set the animation options
SplashScreen.setOptions({
  duration: 400,
  fade: true,
});

if (ENV.ENVIRONMENT === 'dev' || ENV.ENVIRONMENT === 'staging') {
  LogBox.ignoreAllLogs();
  require('./ReactotronConfig');
}

const App = () => {
  const [loaded, error] = useFonts({
    'Manrope-Regular': Manrope_400Regular,
    'Manrope-Medium': Manrope_500Medium,
    'Manrope-SemiBold': Manrope_600SemiBold,
    'Manrope-Bold': Manrope_700Bold,
  });
  const { getBiometric } = useBiometric();
  const { appIsReady, hasAuthError, logout } = useInitialize();

  useEffect(() => {
    if (appIsReady) {
      SplashScreen.hide();
    } else {
      getBiometric();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appIsReady]);

  if (!loaded && !error && !appIsReady) {
    return null;
  }

  return (
    <>
      <dynamicClient.reactNative.WebView />

      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
      />
      <KeyboardProvider navigationBarTranslucent>
        <SafeAreaProvider>
          <TamaguiProvider config={config}>
            <QueryClientProvider client={queryClient}>
              <GestureHandlerRootView>
                <Navigation onReady={SplashScreen.hideAsync} />
              </GestureHandlerRootView>
            </QueryClientProvider>

            <DialogBase
              open={hasAuthError}
              title="Authentication failed."
              message="Please log in with your email or social account."
              buttonLabel="OK"
              onPress={logout}
            />
          </TamaguiProvider>
        </SafeAreaProvider>
      </KeyboardProvider>
    </>
  );
};

export default App;
