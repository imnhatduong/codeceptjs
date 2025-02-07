import { renderHook } from 'test-utils';
import {
  useAccount,
  useIsSolanaWalletEmbedded,
  useHasSolanaWallet,
} from '../useAccount';
import { useUserStore } from '@/stores';
import { useDynamic } from '@/services';

jest.mock('@/stores', () => ({
  useAuthStore: jest.fn(),
  useUserStore: jest.fn(),
}));
jest.mock('@/services', () => ({
  useDynamic: jest.fn(),
}));

describe('useAccount', () => {
  it('should return account, isEoa, and isWalletConnectionDeferred', () => {
    const mockAccount = {
      isEoaSigner: jest.fn().mockReturnValue(true),
      isWalletDeferred: jest.fn().mockReturnValue(false),
    };
    (useUserStore as jest.Mock).mockReturnValue({ account: mockAccount });

    const { result } = renderHook(() => useAccount());

    expect(result.current.account).toBe(mockAccount);
    expect(result.current.isEoa).toBe(true);
    expect(result.current.isWalletConnectionDeferred).toBe(false);
  });
});

describe('useIsSolanaWalletEmbedded', () => {
  it('should return false if account is not present', () => {
    (useUserStore as jest.Mock).mockReturnValue({ account: null });
    (useDynamic as jest.Mock).mockReturnValue({
      wallets: { userWallets: [], embedded: { hasWallet: false } },
    });

    const { result } = renderHook(() => useIsSolanaWalletEmbedded());

    expect(result.current).toBe(false);
  });

  it('should return false if solanaAddress is not present', () => {
    const mockAccount = {
      getWallets: jest.fn().mockReturnValue({ solanaAddress: null }),
    };
    (useUserStore as jest.Mock).mockReturnValue({ account: mockAccount });
    (useDynamic as jest.Mock).mockReturnValue({
      wallets: { userWallets: [], embedded: { hasWallet: false } },
    });

    const { result } = renderHook(() => useIsSolanaWalletEmbedded());

    expect(result.current).toBe(false);
  });

  it('should return false if dynamicWallet is not found', () => {
    const mockAccount = {
      getWallets: jest.fn().mockReturnValue({ solanaAddress: 'address' }),
    };
    (useUserStore as jest.Mock).mockReturnValue({ account: mockAccount });
    (useDynamic as jest.Mock).mockReturnValue({
      wallets: { userWallets: [], embedded: { hasWallet: false } },
    });

    const { result } = renderHook(() => useIsSolanaWalletEmbedded());

    expect(result.current).toBe(false);
  });

  it('should return true if dynamicWallet is found and embedded hasWallet is true', () => {
    const mockAccount = {
      getWallets: jest.fn().mockReturnValue({ solanaAddress: 'address' }),
    };
    const mockWallets = {
      userWallets: [{ address: 'address' }],
      embedded: { hasWallet: true },
    };
    (useUserStore as jest.Mock).mockReturnValue({ account: mockAccount });
    (useDynamic as jest.Mock).mockReturnValue({ wallets: mockWallets });

    const { result } = renderHook(() => useIsSolanaWalletEmbedded());

    expect(result.current).toBe(true);
  });
});

describe('useHasSolanaWallet', () => {
  it('should return false if account is not present', () => {
    (useUserStore as jest.Mock).mockReturnValue({ account: null });

    const { result } = renderHook(() => useHasSolanaWallet());

    expect(result.current).toBe(false);
  });

  it('should return false if solanaAddress is not present', () => {
    const mockAccount = {
      getWallets: jest.fn().mockReturnValue({ solanaAddress: null }),
    };
    (useUserStore as jest.Mock).mockReturnValue({ account: mockAccount });

    const { result } = renderHook(() => useHasSolanaWallet());

    expect(result.current).toBe(false);
  });

  it('should return true if solanaAddress is present', () => {
    const mockAccount = {
      getWallets: jest.fn().mockReturnValue({ solanaAddress: 'address' }),
    };
    (useUserStore as jest.Mock).mockReturnValue({ account: mockAccount });

    const { result } = renderHook(() => useHasSolanaWallet());

    expect(result.current).toBe(true);
  });
});
