import { keyBy } from './object';
import {
  DEFAULT_CHAIN_LIST,
  SOLANA_CHAIN_ID,
  SOLANA_WALLET_NETWORK,
  SUPPORTED_CHAINS,
} from '@/constants';

export function isSolanaChainId(chainId: number | string) {
  return (
    chainId.toString() === SOLANA_CHAIN_ID || chainId === SOLANA_WALLET_NETWORK
  );
}

const getChainId = (chainId: number | string) => {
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

  const chain = getChainById(getChainId(chainId));

  if (!chain) {
    console.warn(`Chain with id ${chainId} not found`);
    return 'Unknown Chain';
  }

  return chain().name;
}

export const getIconByChainId = (chainId: number | null) => {
  const chain = DEFAULT_CHAIN_LIST.find(c => c.chainId === chainId);

  return chain?.icon;
};
