import * as LocalAuthentication from 'expo-local-authentication';
import { Alert } from 'react-native';

export const getBiometrics = async () => {
  // Check if biometrics are set up
  const hasBiometrics = await LocalAuthentication.isEnrolledAsync();
  if (!hasBiometrics) {
    Alert.alert('No biometric authentication methods available');
    return false;
  }

  // Authenticate user
  const { success } = await LocalAuthentication.authenticateAsync({
    promptMessage: 'Authenticate with Biometrics',
    fallbackLabel: 'Use Password',
  });

  return success;
};
