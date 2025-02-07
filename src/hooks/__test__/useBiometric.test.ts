import { renderHook, act } from 'test-utils';
import { useBiometric } from '../useBiometric';
import { useAuthStore } from '@/stores';
import { getBiometricType, validateBiometric } from '@/utils/biometric';
import { BiometricType } from '@/interfaces';

jest.mock('@/stores', () => ({
  useAuthStore: jest.fn(),
}));
jest.mock('@/utils/biometric', () => ({
  getBiometricType: jest.fn(),
  validateBiometric: jest.fn(),
}));

describe('useBiometric', () => {
  const setBiometricTypeMock = jest.fn();
  const onSuccessMock = jest.fn();
  const onErrorMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthStore as jest.Mock).mockReturnValue([
      BiometricType.FACE_ID,
      setBiometricTypeMock,
    ]);
  });

  it('should get and set biometric type', async () => {
    (getBiometricType as jest.Mock).mockResolvedValue(BiometricType.FACE_ID);

    const { result } = renderHook(() => useBiometric());

    await act(async () => {
      const type = await result.current.getBiometric();
      expect(type).toBe(BiometricType.FACE_ID);
      expect(setBiometricTypeMock).toHaveBeenCalledWith(BiometricType.FACE_ID);
    });
  });

  it('should validate biometric successfully', async () => {
    (validateBiometric as jest.Mock).mockResolvedValue(true);

    const { result } = renderHook(() => useBiometric());

    await act(async () => {
      await result.current.biometricValidation({
        onSuccess: onSuccessMock,
        onError: onErrorMock,
      });
      expect(validateBiometric).toHaveBeenCalledWith(BiometricType.FACE_ID);
      expect(onSuccessMock).toHaveBeenCalled();
      expect(onErrorMock).not.toHaveBeenCalled();
    });
  });

  it('should handle biometric validation failure', async () => {
    (validateBiometric as jest.Mock).mockResolvedValue(false);

    const { result } = renderHook(() => useBiometric());

    await act(async () => {
      await result.current.biometricValidation({
        onSuccess: onSuccessMock,
        onError: onErrorMock,
      });
      expect(validateBiometric).toHaveBeenCalledWith(BiometricType.FACE_ID);
      expect(onSuccessMock).not.toHaveBeenCalled();
      expect(onErrorMock).toHaveBeenCalled();
    });
  });

  it('should use provided biometric type for validation', async () => {
    (validateBiometric as jest.Mock).mockResolvedValue(true);

    const { result } = renderHook(() => useBiometric());

    await act(async () => {
      await result.current.biometricValidation({
        type: BiometricType.TOUCH_ID,
        onSuccess: onSuccessMock,
        onError: onErrorMock,
      });
      expect(validateBiometric).toHaveBeenCalledWith(BiometricType.TOUCH_ID);
      expect(onSuccessMock).toHaveBeenCalled();
      expect(onErrorMock).not.toHaveBeenCalled();
    });
  });
});
