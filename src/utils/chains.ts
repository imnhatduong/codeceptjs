import { GetThemeValueForKey } from 'tamagui';
import { keyBy } from './object';
import {
  CHAIN_LIST_CUSTOM_SIZE,
  DEFAULT_CHAIN_LIST,
  SOLANA_CHAIN_ID,
  SOLANA_WALLET_NETWORK,
  SUPPORTED_CHAINS,
} from '@/constants';

export function isSolanaChainId(chainId: number | string) {
  return (
    chainId?.toString() === SOLANA_CHAIN_ID || chainId === SOLANA_WALLET_NETWORK
  );
}

export const getChainId = (chainId: number | string) => {
  if (chainId === SOLANA_WALLET_NETWORK) {
    return Number.parseInt(SOLANA_CHAIN_ID, 10);
  }

  return typeof chainId === 'string' ? Number.parseInt(chainId, 10) : chainId;
};

export const getChainById = (chainId: number) => () => {
  const chainsById = keyBy(SUPPORTED_CHAINS, chain => chain.id);

  return chainsById[chainId];
};

export function getChainName(chainId: number | string | null) {
  if (chainId === null) {
    return 'All Network';
  }

  if (isSolanaChainId(chainId)) {
    return 'Solana';
  }

  const chain = getChainById(getChainId(chainId))();

  if (!chain) {
    console.warn(`Chain with id ${chainId} not found`);
    return 'Unknown Chain';
  }

  return chain?.name;
}

export const getIconByChainId = (
  chainId: number | null,
  size?: number | GetThemeValueForKey<'width'>,
) => {
  const chainList = size ? CHAIN_LIST_CUSTOM_SIZE(size) : DEFAULT_CHAIN_LIST;
  const chain = chainList.find(c => c.chainId === chainId);

  return chain?.icon;
};
