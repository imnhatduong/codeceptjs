import { NavigationContainer } from '@react-navigation/native';

import { AppStackNavigation } from './AppStackNavigation';

interface NavigationProps {
  onReady: () => void;
}

export const Navigation = ({ onReady }: NavigationProps) => {
  return (
    <NavigationContainer onReady={onReady}>
      <AppStackNavigation />
    </NavigationContainer>
  );
};
