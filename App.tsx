import 'react-native-get-random-values';
import { useEffect } from 'react';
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
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Navigation
import { Navigation } from './src/navigation';

// Themes
import { config } from '@/themes';

// Logic
import { dynamicClient } from '@/services';
import { queryClient } from '@/configs';
import { useInitialize } from '@/hooks';

// Constants
import { ENV } from '@/constants';

SplashScreen.preventAutoHideAsync();

// Set the animation options
SplashScreen.setOptions({
  duration: 200,
  fade: true,
});

if (ENV.ENVIRONMENT === 'dev' || ENV.ENVIRONMENT === 'staging') {
  require('./ReactotronConfig');
}

const App = () => {
  const [loaded, error] = useFonts({
    'Manrope-Regular': Manrope_400Regular,
    'Manrope-Medium': Manrope_500Medium,
    'Manrope-SemiBold': Manrope_600SemiBold,
    'Manrope-Bold': Manrope_700Bold,
  });

  const { appIsReady } = useInitialize();

  useEffect(() => {
    if (appIsReady) {
      SplashScreen.hide();
    }
  }, [appIsReady]);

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
