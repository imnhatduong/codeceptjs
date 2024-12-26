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

// Config themes
import { config } from '@/themes';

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
    <TamaguiProvider config={config}>
      <StatusBar barStyle="light-content" />
      <QueryClientProvider client={queryClient}>
        <Navigation onReady={SplashScreen.hideAsync} />
      </QueryClientProvider>
    </TamaguiProvider>
  );
};

export default App;
