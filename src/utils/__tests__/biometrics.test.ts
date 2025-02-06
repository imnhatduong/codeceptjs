import {
  checkAvailableBiometricsAtDevice,
  getBiometricType,
  validateBiometric,
  BIOMETRIC_MAPPING,
} from '../biometric';
import {
  isEnrolledAsync,
  supportedAuthenticationTypesAsync,
  authenticateAsync,
  AuthenticationType,
} from 'expo-local-authentication';
import { Alert } from 'react-native';
import { BiometricType } from '@/interfaces';
import { isIOS } from '@/utils';

jest.mock('expo-local-authentication', () => ({
  isEnrolledAsync: jest.fn(),
  supportedAuthenticationTypesAsync: jest.fn(),
  authenticateAsync: jest.fn(),
  AuthenticationType: {
    FINGERPRINT: 1,
    FACIAL_RECOGNITION: 2,
  },
}));

jest.mock('react-native', () => ({
  Alert: {
    alert: jest.fn(),
  },
}));

jest.mock('@/utils', () => ({
  isIOS: jest.fn(),
}));

jest.mock('react-native-svg', () => ({
  Svg: 'Svg',
  Path: 'Path',
  Defs: 'Defs',
  RadialGradient: 'RadialGradient',
  Stop: 'Stop',
}));

jest.mock('tamagui', () => ({
  styled: jest.fn(),
  Stack: 'Stack',
  StackProps: jest.fn(),
}));

jest.mock('@tamagui/lucide-icons', () => ({
  ArrowRightLeft: 'ArrowRightLeft',
  ArrowDown: 'ArrowDown',
  ArrowUp: 'ArrowUp',
}));

describe('biometric', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('checkAvailableBiometricsAtDevice', () => {
    test('returns true when biometrics are enrolled', async () => {
      (isEnrolledAsync as jest.Mock).mockResolvedValue(true);

      const result = await checkAvailableBiometricsAtDevice({});
      expect(result).toBe(true);
      expect(Alert.alert).not.toHaveBeenCalled();
    });

    test('returns false and shows alert when biometrics are not enrolled and showNotification is true', async () => {
      (isEnrolledAsync as jest.Mock).mockResolvedValue(false);

      const callback = jest.fn();
      const result = await checkAvailableBiometricsAtDevice({
        showNotification: true,
        callback,
      });
      expect(result).toBe(false);
      expect(Alert.alert).toHaveBeenCalledWith(
        'Biometric not found.',
        'Please setup biometric first.',
        [{ text: 'OK', onPress: callback }],
      );
    });

    test('returns false and does not show alert when biometrics are not enrolled and showNotification is false', async () => {
      (isEnrolledAsync as jest.Mock).mockResolvedValue(false);

      const result = await checkAvailableBiometricsAtDevice({
        showNotification: false,
      });
      expect(result).toBe(false);
      expect(Alert.alert).not.toHaveBeenCalled();
    });
  });

  describe('getBiometricType', () => {
    test('returns BIOMETRIC when multiple types are supported', async () => {
      (supportedAuthenticationTypesAsync as jest.Mock).mockResolvedValue([
        AuthenticationType.FACIAL_RECOGNITION,
        AuthenticationType.FINGERPRINT,
      ]);

      const result = await getBiometricType();
      expect(result).toBe(BiometricType.BIOMETRIC);
    });

    test('returns mapped type when one type is supported', async () => {
      (supportedAuthenticationTypesAsync as jest.Mock).mockResolvedValue([
        AuthenticationType.FINGERPRINT,
      ]);
      (isIOS as unknown as jest.Mock).mockReturnValue(true);

      const result = await getBiometricType();
      expect(result).toBe(BIOMETRIC_MAPPING[AuthenticationType.FINGERPRINT]);
    });

    test('returns undefined when no types are supported', async () => {
      (supportedAuthenticationTypesAsync as jest.Mock).mockResolvedValue([]);

      const result = await getBiometricType();
      expect(result).toBeUndefined();
    });
  });

  describe('validateBiometric', () => {
    test('returns true when authentication is successful', async () => {
      (authenticateAsync as jest.Mock).mockResolvedValue({ success: true });

      const result = await validateBiometric(BiometricType.FACE_ID);
      expect(result).toBe(true);
    });

    test('returns false when authentication fails', async () => {
      (authenticateAsync as jest.Mock).mockResolvedValue({ success: false });

      const result = await validateBiometric(BiometricType.FACE_ID);
      expect(result).toBe(false);
    });

    test('returns false when an error occurs during authentication', async () => {
      (authenticateAsync as jest.Mock).mockRejectedValue(
        new Error('Authentication error'),
      );

      const result = await validateBiometric(BiometricType.FACE_ID);
      expect(result).toBe(false);
    });
  });
});
