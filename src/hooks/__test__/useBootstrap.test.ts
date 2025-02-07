import { renderHook } from 'test-utils';
import { useBootstrap } from '../useBootstrap';
import { useAuth } from '@/hooks/useAuth';
import { useDynamic } from '@/services';
import { useAuthStore } from '@/stores';
import { defiSdk } from '@/configs';

jest.mock('@/hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));
jest.mock('@/services', () => ({
  useDynamic: jest.fn(),
}));
jest.mock('@/stores', () => ({
  useAuthStore: jest.fn(),
}));
jest.mock('@/configs', () => ({
  defiSdk: {
    setJwt: jest.fn(),
  },
}));

describe('useBootstrap', () => {
  const getExistAccount = jest.fn();
  const setJwt = jest.fn();

  beforeEach(() => {
    (useAuthStore as jest.Mock).mockReturnValue([jest.fn()]);
    (useAuth as jest.Mock).mockReturnValue({ getExistAccount });
    (useDynamic as jest.Mock).mockReturnValue({
      auth: { token: 'test-token' },
    });
    (defiSdk.setJwt as jest.Mock) = setJwt;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should set onboarding to false on mount', () => {
    renderHook(() => useBootstrap());
    const [setIsOnboarding] = useAuthStore();
    expect(setIsOnboarding).toHaveBeenCalledWith(false);
  });

  it('should not call updateDefiSdk if auth token is not available', async () => {
    (useDynamic as jest.Mock).mockReturnValue({ auth: {} });
    renderHook(() => useBootstrap());
    expect(setJwt).not.toHaveBeenCalled();
    expect(getExistAccount).not.toHaveBeenCalled();
  });
});
