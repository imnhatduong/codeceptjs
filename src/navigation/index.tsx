import { NavigationContainer, Theme } from '@react-navigation/native';

import { AppStackNavigation } from './AppStackNavigator';

interface NavigationProps {
  onReady: () => void;
}

const navigationTheme: Theme = {
  dark: true,
  colors: {
    primary: '$primary',
    background: '$primary',
    card: '$primary',
    text: '$white10',
    border: '$primary',
    notification: '$primary',
  },
  fonts: {
    regular: {
      fontFamily: '',
      fontWeight: 'bold',
    },
    medium: {
      fontFamily: '',
      fontWeight: 'bold',
    },
    bold: {
      fontFamily: '',
      fontWeight: 'bold',
    },
    heavy: {
      fontFamily: '',
      fontWeight: 'bold',
    },
  },
};

export const Navigation = ({ onReady }: NavigationProps) => (
  <NavigationContainer onReady={onReady} theme={navigationTheme}>
    <AppStackNavigation />
  </NavigationContainer>
);
