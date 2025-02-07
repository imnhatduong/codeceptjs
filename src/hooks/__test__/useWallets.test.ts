import { renderHook } from 'test-utils';
import { useDynamic } from '@/services';
import { ChainSymbol } from '@/constants';
import {
  formatAccountWallets,
  formatDynamicCredentialsToWallets,
} from '@/utils';
import { useGetWallets } from '@/apis';
import { useWallets } from '..';

jest.mock('@/apis');
jest.mock('@/services', () => ({
  useDynamic: jest.fn(),
}));
jest.mock('@/utils');
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}));
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn().mockImplementation(key => ({
    toString: () => key,
  })),
}));
jest.mock('@defi-app/sdk', () => ({
  DefiAppSDK: jest.fn().mockImplementation(() => ({
    someMethod: jest.fn(),
  })),
  Environment: {
    PRODUCTION: 'production',
    DEVELOPMENT: 'development',
  },
}));
jest.mock('react-native-keyboard-controller', () => ({
  useKeyboardController: jest.fn().mockReturnValue({
    isKeyboardVisible: false,
    keyboardHeight: 0,
  }),
}));
jest.mock('@defi-app/sdk/services/ExecutionClient/execution-client', () => ({
  QuoteExecutionError: jest.fn().mockImplementation(() => ({
    message: 'Mocked QuoteExecutionError',
  })),
}));

describe('useWallets', () => {
  const mockWallets = [
    {
      isActive: true,
      publicAddress: '0x123',
      eoaSignerAddress: '0xabc',
      chainType: ChainSymbol.EVM,
      isEmbedded: true,
    },
    {
      isActive: false,
      publicAddress: '0x456',
      eoaSignerAddress: '0xdef',
      chainType: ChainSymbol.Solana,
      isEmbedded: true,
    },
  ];

  const mockDynamicCredentials = [{ address: '0x123' }];

  beforeEach(() => {
    (useGetWallets as jest.Mock).mockReturnValue({ data: mockWallets });
    (useDynamic as jest.Mock).mockReturnValue({
      auth: {
        authenticatedUser: {
          verifiedCredentials: mockDynamicCredentials,
        },
      },
    });
    (formatAccountWallets as jest.Mock).mockReturnValue({
      isEvmEmbedded: true,
      evmAddress: '0x123',
      isSolanaEmbedded: false,
      solanaAddress: '0x456',
    });
    (formatDynamicCredentialsToWallets as jest.Mock).mockReturnValue(
      mockDynamicCredentials,
    );
  });

  it('returns the correct values', () => {
    const { result } = renderHook(() => useWallets());

    expect(result.current.activeWallets).toEqual([mockWallets[0]]);
    expect(result.current.evmEmbeddedWallet).toEqual(mockWallets[0]);
    expect(result.current.solanaEmbeddedWallet).toEqual(mockWallets[1]);
    expect(result.current.dynamicWallets).toEqual(mockDynamicCredentials);
    expect(result.current.defiWallets).toEqual(mockWallets);
    expect(result.current.activeFormatDefiWallets).toEqual({
      isEvmEmbedded: true,
      evmAddress: '0x123',
      isSolanaEmbedded: false,
      solanaAddress: '0x456',
    });
    expect(result.current.evmActiveWalletAddress).toEqual('0x123');
    expect(result.current.solanaActiveWalletAddress).toEqual('');
  });
});
