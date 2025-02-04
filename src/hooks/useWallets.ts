import { useMemo } from 'react';
import { useGetWallets } from '@/apis';
import { ChainSymbol } from '@/constants';
import { useDynamic } from '@/services';
import {
  formatAccountWallets,
  formatDynamicCredentialsToWallets,
} from '@/utils';

export const useWallets = () => {
  const { data: wallets } = useGetWallets();
  const { auth } = useDynamic();

  const dynamicWallets = auth?.authenticatedUser?.verifiedCredentials
    ? formatDynamicCredentialsToWallets(
        auth?.authenticatedUser?.verifiedCredentials,
      )
    : null;

  const activeWallets = useMemo(
    () =>
      wallets?.filter(
        wallet =>
          wallet.isActive &&
          dynamicWallets?.some(
            dynamicWallet =>
              dynamicWallet?.address === wallet.publicAddress ||
              dynamicWallet?.address === wallet.eoaSignerAddress,
          ),
      ),
    [wallets],
  );

  const evmEmbeddedWallet = wallets
    ?.filter(wallet => wallet.chainType === ChainSymbol.EVM)
    .find(wallet => wallet.isEmbedded);

  const solanaEmbeddedWallet = wallets
    ?.filter(wallet => wallet.chainType === ChainSymbol.Solana)
    .find(wallet => wallet.isEmbedded);

  const activeFormatDefiWallets = useMemo(
    () => formatAccountWallets(wallets || []),
    [wallets],
  );

  const evmActiveWalletAddress =
    activeFormatDefiWallets.isEvmEmbedded ||
    dynamicWallets?.some(
      dynamicWallet =>
        dynamicWallet?.address === activeFormatDefiWallets?.evmAddress,
    )
      ? activeFormatDefiWallets?.evmAddress
      : '';

  const solanaActiveWalletAddress =
    activeFormatDefiWallets.isSolanaEmbedded ||
    dynamicWallets?.some(
      dynamicWallet =>
        dynamicWallet?.address === activeFormatDefiWallets?.solanaAddress,
    )
      ? activeFormatDefiWallets?.solanaAddress
      : '';

  return {
    activeWallets,
    evmEmbeddedWallet,
    solanaEmbeddedWallet,
    dynamicWallets,
    defiWallets: wallets,
    activeFormatDefiWallets,
    evmActiveWalletAddress,
    solanaActiveWalletAddress,
  };
};
