import { StatusBar } from 'react-native';
import { TamaguiProvider } from 'tamagui';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  useFonts,
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope';
import * as SplashScreen from 'expo-splash-screen';

// Navigation
import { Navigation } from './src/navigation';

// Themes
import { config } from '@/themes';

// Configs
import { dynamicClient } from '@/services/dynamic/client';

SplashScreen.preventAutoHideAsync();

// Create a client
const queryClient = new QueryClient();

const App = () => {
  const [loaded, error] = useFonts({
    'Manrope-Regular': Manrope_400Regular,
    'Manrope-Medium': Manrope_500Medium,
    'Manrope-SemiBold': Manrope_600SemiBold,
    'Manrope-Bold': Manrope_700Bold,
  });

  if (!loaded && !error) {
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
          <Navigation onReady={SplashScreen.hideAsync} />
        </QueryClientProvider>
      </TamaguiProvider>
    </>
  );
};

export default App;
