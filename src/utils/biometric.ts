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
  [AuthenticationType.FACIAL_RECOGNITION]: {
    title: isIOS ? BiometricType.FACE_ID : BiometricType.FACE_RECOGNITION,
  },
  [AuthenticationType.FINGERPRINT]: {
    title: isIOS ? BiometricType.TOUCH_ID : BiometricType.FINGERPRINT,
  },
  [AuthenticationType.IRIS]: {
    title: BiometricType.IRIS,
  },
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

  if (types.length) {
    const faceId = types.find(
      it => it === AuthenticationType.FACIAL_RECOGNITION,
    );

    const touchId = types.find(it => it === AuthenticationType.FINGERPRINT);

    const irisId = types.find(it => it === AuthenticationType.IRIS);

    switch (true) {
      case !!faceId:
        type = BIOMETRIC_MAPPING[AuthenticationType.FACIAL_RECOGNITION].title;
        break;
      case !!touchId:
        type = BIOMETRIC_MAPPING[AuthenticationType.FINGERPRINT].title;
        break;
      case !!irisId:
        type = BIOMETRIC_MAPPING[AuthenticationType.IRIS].title;
        break;
      default:
        break;
    }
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
