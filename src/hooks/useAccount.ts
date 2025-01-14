import { useMemo } from 'react';
import { useUserStore } from '@/stores';
import { useDynamic } from '@/services';

export function useAccount() {
  const { account } = useUserStore();
  const isEoa = account?.isEoaSigner();
  const isWalletConnectionDeferred = account?.isWalletDeferred();
  return { account, isEoa, isWalletConnectionDeferred };
}

export function useIsSolanaWalletEmbedded() {
  const { wallets } = useDynamic();
  const userWallets = wallets.userWallets;
  const { account } = useUserStore();

  return useMemo(() => {
    if (!account) return false;
    const { solanaAddress } = account.getWallets();
    if (!solanaAddress) return false;
    const address = solanaAddress.toString();

    const dynamicWallet = userWallets.find(wallet => {
      return wallet.address === address;
    });
    if (!dynamicWallet) return false;

    return wallets.embedded.hasWallet;
  }, [account, userWallets, wallets.embedded.hasWallet]);
}

export function useHasSolanaWallet() {
  const { account } = useUserStore();

  return useMemo(
    () => !!(account && account.getWallets().solanaAddress),
    [account],
  );
}
