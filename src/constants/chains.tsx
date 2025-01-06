import { arbitrum, base, bsc, mainnet } from 'viem/chains';
import {
  TokenAllIcon,
  TokenArbitrumOneIcon,
  TokenBaseIcon,
  TokenBNBSmartChainIcon,
  TokenEthereumIcon,
  TokenSolanaIcon,
} from '@/icons';

export const DEFAULT_CHAIN_LIST = [
  {
    icon: <TokenAllIcon width="$8" height="$8" />,
    name: 'All',
    chainId: null,
  },
  {
    icon: <TokenSolanaIcon />,
    name: 'Solana',
    chainId: 1151111081099710,
  },
  {
    icon: <TokenArbitrumOneIcon />,
    name: 'Arbitrum One',
    chainId: 42161,
  },
  {
    icon: <TokenEthereumIcon />,
    name: 'Ethereum',
    chainId: 1,
  },
  {
    icon: <TokenBNBSmartChainIcon />,
    name: 'BNB Smart Chain',
    chainId: 56,
  },
  {
    icon: <TokenBaseIcon />,
    name: 'Base',
    chainId: 8453,
  },
];

export const SUPPORTED_CHAINS = [mainnet, arbitrum, bsc, base];
export const SOLANA_CHAIN_ID = '1151111081099710';
// wallet.connector.getNetwork() returns 'mainnet' for Solana, not a chain ID
export const SOLANA_WALLET_NETWORK = 'mainnet';
export const CHAINS_ALL = [
  Number(SOLANA_CHAIN_ID),
  ...SUPPORTED_CHAINS.map(chain => chain.id),
];

export enum ChainClassification {
  EVM = 'EVM',
  Solana = 'Solana',
}

export enum ChainSymbol {
  EVM = 'evm',
  Solana = 'svm',
}
