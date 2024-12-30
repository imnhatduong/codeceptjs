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
    chainId: '',
  },
  {
    icon: <TokenSolanaIcon />,
    name: 'Solana',
    chainId: '1151111081099710',
  },
  {
    icon: <TokenArbitrumOneIcon />,
    name: 'Arbitrum One',
    chainId: '42161',
  },
  {
    icon: <TokenEthereumIcon />,
    name: 'Ethereum',
    chainId: '1',
  },
  {
    icon: <TokenBNBSmartChainIcon />,
    name: 'BNB Smart Chain',
    chainId: '56',
  },
  {
    icon: <TokenBaseIcon />,
    name: 'Base',
    chainId: '8453',
  },
];
