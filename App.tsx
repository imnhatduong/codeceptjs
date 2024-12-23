import { TamaguiProvider } from 'tamagui';
import {
  useFonts,
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope';

// Navigation
import { Navigation } from './src/navigation';

// Config themes
import { config } from '@/themes';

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
      <Navigation />
    </TamaguiProvider>
  );
};

export default App;
