import { renderHook, act, waitFor } from 'test-utils';
import { useInitialize } from '../useInitialize';
import { useAuthStore } from '@/stores';
import { useAppState } from '../useAppState';
import { checkAvailableBiometricsAtDevice } from '@/utils/biometric';
import { useBiometric } from '../useBiometric';
import { useAutoLogout } from '../useAuth';

jest.mock('@/stores', () => ({
  useAuthStore: jest.fn(),
}));
jest.mock('../useAppState', () => ({
  useAppState: jest.fn(),
}));
jest.mock('@/utils/biometric', () => ({
  checkAvailableBiometricsAtDevice: jest.fn(),
}));
jest.mock('../useBiometric', () => ({
  useBiometric: jest.fn(),
}));
jest.mock('../useAuth', () => ({
  useAutoLogout: jest.fn(),
}));

describe('useInitialize', () => {
  const mockUseAuthStore = useAuthStore as jest.Mock;
  const mockUseAppState = useAppState as jest.Mock;
  const mockCheckAvailableBiometricsAtDevice =
    checkAvailableBiometricsAtDevice as jest.Mock;
  const mockUseBiometric = useBiometric as jest.Mock;
  const mockUseAutoLogout = useAutoLogout as jest.Mock;

  beforeEach(() => {
    mockUseAuthStore.mockReturnValue([
      false, // isAuthenticated
      false, // isEnabledBiometric
      null, // biometricType
      null, // lastLogin
      jest.fn(), // setEnabledBiometric
      jest.fn(), // setLastLogin
    ]);
    mockUseAppState.mockImplementation(({ onActive }) => {
      onActive();
    });
    mockCheckAvailableBiometricsAtDevice.mockResolvedValue(true);
    mockUseBiometric.mockReturnValue({
      biometricValidation: jest.fn(),
      getBiometric: jest.fn().mockResolvedValue('fingerprint'),
    });
    mockUseAutoLogout.mockReturnValue({
      autoLogout: jest.fn(),
    });
  });

  it('should set appIsReady to true if biometric is not required', async () => {
    const { result } = renderHook(() => useInitialize());

    await waitFor(() => {
      expect(result.current.appIsReady).toBe(true);
    });
  });

  it('should call autoLogout if biometric is not available and user is authenticated', async () => {
    mockUseAuthStore.mockReturnValueOnce([
      true, // isAuthenticated
      true, // isEnabledBiometric
      null, // biometricType
      Date.now() - 61 * 60000, // lastLogin more than 1 hour ago
      jest.fn(), // setEnabledBiometric
      jest.fn(), // setLastLogin
    ]);
    mockCheckAvailableBiometricsAtDevice.mockResolvedValueOnce(false);
    const { result } = renderHook(() => useInitialize());

    await waitFor(() => {
      expect(result.current.appIsReady).toBe(true);
    });
    expect(mockUseAutoLogout().autoLogout).toHaveBeenCalled();
  });

  it('should validate biometric if biometric is available and enabled', async () => {
    const mockBiometricValidation = jest.fn();
    mockUseBiometric.mockReturnValueOnce({
      biometricValidation: mockBiometricValidation,
      getBiometric: jest.fn().mockResolvedValue('fingerprint'),
    });
    mockUseAuthStore.mockReturnValueOnce([
      true, // isAuthenticated
      true, // isEnabledBiometric
      'fingerprint', // biometricType
      Date.now() - 61 * 60000, // lastLogin more than 1 hour ago
      jest.fn(), // setEnabledBiometric
      jest.fn(), // setLastLogin
    ]);
    renderHook(() => useInitialize());

    await waitFor(() => {
      expect(mockBiometricValidation).toHaveBeenCalled();
    });
  });

  it('should set hasAuthError to true if biometric validation fails', async () => {
    const mockBiometricValidation = jest.fn(({ onError }) => onError());
    mockUseBiometric.mockReturnValueOnce({
      biometricValidation: mockBiometricValidation,
      getBiometric: jest.fn().mockResolvedValue('fingerprint'),
    });
    mockUseAuthStore.mockReturnValueOnce([
      true, // isAuthenticated
      true, // isEnabledBiometric
      'fingerprint', // biometricType
      Date.now() - 61 * 60000, // lastLogin more than 1 hour ago
      jest.fn(), // setEnabledBiometric
      jest.fn(), // setLastLogin
    ]);
    const { result } = renderHook(() => useInitialize());

    await waitFor(() => {
      expect(result.current.hasAuthError).toBe(true);
    });
  });

  it('should call autoLogout on logout', () => {
    const { result } = renderHook(() => useInitialize());

    act(() => {
      result.current.logout();
    });

    expect(mockUseAutoLogout().autoLogout).toHaveBeenCalled();
  });
});
