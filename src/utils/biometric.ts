import { BiometricType } from '@/interfaces';
import { isIOS } from '@/utils';
import {
  AuthenticationType,
  supportedAuthenticationTypesAsync,
  authenticateAsync,
  isEnrolledAsync,
} from 'expo-local-authentication';
import { Alert } from 'react-native';

export const BIOMETRIC_MAPPING = {
  [AuthenticationType.FACIAL_RECOGNITION]: isIOS
    ? BiometricType.FACE_ID
    : BiometricType.FACE_RECOGNITION,

  [AuthenticationType.FINGERPRINT]: isIOS
    ? BiometricType.TOUCH_ID
    : BiometricType.FINGERPRINT,

  [AuthenticationType.IRIS]: BiometricType.IRIS,
};

export const checkAvailableBiometricsAtDevice = async ({
  showNotification,
  callback,
}: {
  showNotification?: boolean;
  callback?: () => void;
}) => {
  const savedBiometricAtDevice = await isEnrolledAsync();
  if (!savedBiometricAtDevice && showNotification) {
    Alert.alert('Biometric not found.', 'Please setup biometric first.', [
      { text: 'OK', onPress: callback },
    ]);
  }

  return savedBiometricAtDevice;
};

export const getBiometricType = async () => {
  const types = await supportedAuthenticationTypesAsync();
  let type: BiometricType | undefined;

  if (types.length > 1) {
    type = BiometricType.BIOMETRIC;
  } else if (types.length === 1) {
    type = BIOMETRIC_MAPPING[types[0]];
  }

  return type;
};

export const validateBiometric = async (type: BiometricType) => {
  try {
    const results = await authenticateAsync({
      promptMessage: `Defi needs to use ${type} to continue.`,
      fallbackLabel: 'Enter password',
      requireConfirmation: false,
    });

    if (results.success) {
      return true;
    }
    return false;
  } catch (error) {
    return false;
  }
};
