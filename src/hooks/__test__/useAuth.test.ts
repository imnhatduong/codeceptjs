import { renderHook, act } from 'test-utils';
import { useAuth } from '../useAuth';
import { useDynamic } from '@/services';
import { useUserStore, useAuthStore, useSwapStore } from '@/stores';
import {
  useCreateDefiUser,
  useGetDefiWallets,
  useActivateWallet,
  useSaveUserWallet,
} from '@/apis';

jest.mock('@/services', () => ({
  useDynamic: jest.fn(),
  dynamicClient: jest.fn(),
}));
jest.mock('@/stores', () => ({
  useUserStore: jest.fn(),
  useAuthStore: jest.fn(),
  useSwapStore: jest.fn(),
}));
jest.mock('@/apis', () => ({
  useCreateDefiUser: jest.fn(),
  useGetDefiWallets: jest.fn(),
  useActivateWallet: jest.fn(),
  useSaveUserWallet: jest.fn(),
}));
jest.mock('@/configs', () => ({
  useConfig: jest.fn(),
  defiSdk: {
    createWallet: jest.fn(),
    getWallets: jest.fn(),
    activateWallet: jest.fn(),
    saveUserWallet: jest.fn(),
    setJwt: jest.fn(),
  },
  queryClient: {
    clear: jest.fn(),
  },
}));
jest.mock('@defi-app/sdk/defi-app-sdk-types', () => ({
  DefiAppWallet: jest.fn(),
  ISolanaSigner: jest.fn(),
  AuthenticationMethod: jest.fn(),
}));

jest.mock('@defi-app/sdk/index', () => ({
  ChainType: {
    EVM: 'evm',
    SVM: 'svm',
  },
}));

describe('useAuth', () => {
  const mockAuth = {
    token: 'mockToken',
    authenticatedUser: { id: 'user1', newUser: false },
    logout: jest.fn(),
  };

  const mockWallets = {
    userWallets: [{ address: 'wallet1', chain: 'EVM', isAuthenticated: true }],
    embedded: { createWallet: jest.fn() },
  };

  beforeEach(() => {
    (useDynamic as jest.Mock).mockReturnValue({
      auth: mockAuth,
      wallets: mockWallets,
    });
    (useUserStore as jest.Mock).mockReturnValue([
      jest.fn(),
      jest.fn(),
      jest.fn(),
    ]);
    (useAuthStore as jest.Mock).mockReturnValue([
      jest.fn(),
      jest.fn(),
      jest.fn(),
      jest.fn(),
    ]);
    (useSwapStore as jest.Mock).mockReturnValue(jest.fn());
    (useCreateDefiUser as jest.Mock).mockReturnValue({
      mutateAsync: jest.fn(),
    });
    (useGetDefiWallets as jest.Mock).mockReturnValue({ data: [] });
    (useActivateWallet as jest.Mock).mockReturnValue({
      mutateAsync: jest.fn(),
    });
    (useSaveUserWallet as jest.Mock).mockReturnValue({
      mutateAsync: jest.fn(),
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should handle login success', async () => {
    const { result } = renderHook(() => useAuth());
    const { onLoginSuccess } = result.current;

    await act(async () => {
      await onLoginSuccess();
    });

    const [setIsAuthenticated, setToken] = useAuthStore();
    const [setUser] = useUserStore();
    expect(setIsAuthenticated).toHaveBeenCalledWith(true);
    expect(setToken).toHaveBeenCalledWith('mockToken');
    expect(setUser).toHaveBeenCalledWith(mockAuth.authenticatedUser);
  });
});
