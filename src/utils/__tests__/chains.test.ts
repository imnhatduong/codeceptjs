import {
  isSolanaChainId,
  getChainId,
  getChainById,
  getChainName,
  getIconByChainId,
} from '../chains';
import {
  CHAIN_LIST_CUSTOM_SIZE,
  SOLANA_CHAIN_ID,
  SOLANA_WALLET_NETWORK,
} from '@/constants';

jest.mock('@/constants', () => ({
  CHAIN_LIST_CUSTOM_SIZE: jest.fn(),
  DEFAULT_CHAIN_LIST: [
    { chainId: 1, icon: 'icon1', name: 'Ethereum' },
    { chainId: 2, icon: 'icon2', name: 'Binance Smart Chain' },
  ],
  SOLANA_CHAIN_ID: 'solana',
  SOLANA_WALLET_NETWORK: 'solana-network',
  SUPPORTED_CHAINS: [
    { id: 1, name: 'Ethereum' },
    { id: 2, name: 'Binance Smart Chain' },
  ],
}));

describe('chains.ts', () => {
  describe('isSolanaChainId', () => {
    it('should return true for SOLANA_CHAIN_ID', () => {
      expect(isSolanaChainId(SOLANA_CHAIN_ID)).toBe(true);
    });

    it('should return true for SOLANA_WALLET_NETWORK', () => {
      expect(isSolanaChainId(SOLANA_WALLET_NETWORK)).toBe(true);
    });

    it('should return false for non-Solana chain ID', () => {
      expect(isSolanaChainId(1)).toBe(false);
    });
  });

  describe('getChainId', () => {
    it('should return parsed SOLANA_CHAIN_ID for SOLANA_WALLET_NETWORK', () => {
      expect(getChainId(SOLANA_WALLET_NETWORK)).toBe(
        parseInt(SOLANA_CHAIN_ID, 10),
      );
    });

    it('should return parsed chain ID for string chain ID', () => {
      expect(getChainId('1')).toBe(1);
    });

    it('should return chain ID for number chain ID', () => {
      expect(getChainId(1)).toBe(1);
    });
  });

  describe('getChainById', () => {
    it('should return chain for valid chain ID', () => {
      const chain = getChainById(1)();
      expect(chain).toEqual({ id: 1, name: 'Ethereum' });
    });

    it('should return undefined for invalid chain ID', () => {
      const chain = getChainById(3)();
      expect(chain).toBeUndefined();
    });
  });

  describe('getChainName', () => {
    it('should return "All Network" for null chain ID', () => {
      expect(getChainName(null)).toBe('All Network');
    });

    it('should return "Solana" for SOLANA_CHAIN_ID', () => {
      expect(getChainName(SOLANA_CHAIN_ID)).toBe('Solana');
    });

    it('should return chain name for valid chain ID', () => {
      expect(getChainName(1)).toBe('Ethereum');
    });

    it('should return "Unknown Chain" for invalid chain ID', () => {
      expect(getChainName(3)).toBe('Unknown Chain');
    });
  });

  describe('getIconByChainId', () => {
    it('should return icon for valid chain ID', () => {
      expect(getIconByChainId(1)).toBe('icon1');
    });

    it('should return undefined for invalid chain ID', () => {
      expect(getIconByChainId(3)).toBeUndefined();
    });

    it('should return icon for valid chain ID with custom size', () => {
      (CHAIN_LIST_CUSTOM_SIZE as jest.Mock).mockReturnValue([
        { chainId: 1, icon: 'customIcon1' },
      ]);
      expect(getIconByChainId(1, 24)).toBe('customIcon1');
    });
  });
});
