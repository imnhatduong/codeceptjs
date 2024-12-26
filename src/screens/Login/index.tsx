import { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Components
import { Button } from '@/components/Button';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';

type LoginScreenProps = AppStackScreenProps<typeof SCREENS.LOGIN>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const handleRegister = useCallback(() => {
    navigation.navigate(SCREENS.REGISTER);
  }, [navigation]);

  const handleNavigateHome = useCallback(() => {
    navigation.navigate(SCREENS.HOME);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text>{`We are running on ${process.env.EXPO_PUBLIC_ENVIRONMENT}`}</Text>
      <Button onPress={handleRegister}>Register</Button>
      <Button onPress={handleNavigateHome}>Home</Button>
      <Button onPress={() => navigation.navigate(SCREENS.SETUP_MFA)}>
        Setup MFA
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5fcff',
  },
});
