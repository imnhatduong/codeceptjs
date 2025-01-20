import { arbitrum, base, bsc, mainnet } from 'viem/chains';
import { ChainId } from '@defi-app/sdk/index';
import {
  TokenAllIcon,
  TokenArbitrumOneIcon,
  TokenBaseIcon,
  TokenBNBSmartChainIcon,
  TokenEthereumIcon,
  TokenSolanaIcon,
} from '@/icons';
import { GetThemeValueForKey } from 'tamagui';

export const DEFAULT_CHAIN_LIST: {
  icon: JSX.Element;
  name: string;
  chainId: ChainId | null;
}[] = [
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

export const CHAIN_LIST_CUSTOM_SIZE = (
  size?: number | GetThemeValueForKey<'width'>,
) => [
  {
    icon: (
      <TokenAllIcon
        width="$8"
        height="$8"
        {...(!!size && { width: size, height: size })}
      />
    ),
    name: 'All',
    chainId: null,
  },
  {
    icon: <TokenSolanaIcon {...(!!size && { width: size, height: size })} />,
    name: 'Solana',
    chainId: 1151111081099710,
  },
  {
    icon: (
      <TokenArbitrumOneIcon {...(!!size && { width: size, height: size })} />
    ),
    name: 'Arbitrum One',
    chainId: 42161,
  },
  {
    icon: <TokenEthereumIcon {...(!!size && { width: size, height: size })} />,
    name: 'Ethereum',
    chainId: 1,
  },
  {
    icon: (
      <TokenBNBSmartChainIcon {...(!!size && { width: size, height: size })} />
    ),
    name: 'BNB Smart Chain',
    chainId: 56,
  },
  {
    icon: <TokenBaseIcon {...(!!size && { width: size, height: size })} />,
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
