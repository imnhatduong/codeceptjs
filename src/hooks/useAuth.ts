import { useCallback, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { mainnet } from 'viem/chains';
import { ISolanaSigner } from '@defi-app/sdk/defi-app-sdk-types';

import { useAuthStore, useSwapStore, useUserStore } from '@/stores';
import { dynamicClient, useDynamic } from '@/services';
import { UserProfile } from '@dynamic-labs/types';
import { defiSdk } from '@/configs';
import { queryClient } from '@/configs';
import { useCreateDefiUser } from '@/apis';

export const useAuth = () => {
  const { auth, wallets } = useDynamic();
  const { mutate: createDefiUser } = useCreateDefiUser();

  const [setUser, clearUser, setAccount] = useUserStore(
    useShallow(state => [state.setUser, state.clearUser, state.setAccount]),
  );
  const [setIsAuthenticated, setToken, setIsOnboarding, clearAuth] =
    useAuthStore(state => [
      state.setIsAuthenticated,
      state.setToken,
      state.setIsOnboarding,
      state.clearAuth,
    ]);

  const clearSwap = useSwapStore(state => state.clearSwap);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const getAccount = useCallback(async () => {
    try {
      const evmWallet = wallets.userWallets?.find(
        wallet => wallet.chain === 'EVM',
      );
      const solanaWallet = wallets.userWallets?.find(
        wallet => wallet.chain === 'SOL',
      );

      const defiWallets = await defiSdk.accounts.getUserWallets();

      const EvmWalletViemClient = evmWallet
        ? await dynamicClient.viem.createWalletClient({
            wallet: evmWallet,
            chain: mainnet,
          })
        : undefined;

      const SolanWalletViemClient = solanaWallet
        ? await dynamicClient.viem.createWalletClient({
            wallet: solanaWallet,
          })
        : undefined;

      const solonaSigner = solanaWallet
        ? dynamicClient.solana.getSigner({ wallet: solanaWallet })
        : undefined;

      if (EvmWalletViemClient && SolanWalletViemClient && solonaSigner) {
        const newAccount = await defiSdk.accounts.createAccount({
          smartAccountAuthMethod: EvmWalletViemClient,
          solanaWallet: solonaSigner as unknown as ISolanaSigner,
        });

        setAccount(newAccount);
      }

      if (defiWallets && defiWallets.length < 1) {
        const evmDefiWallet = defiWallets.find(
          wallet => wallet.chainType === 'evm',
        );
        const solanaDefiWallet = defiWallets.find(
          wallet => wallet.chainType === 'svm',
        );

        if (evmWallet && !evmDefiWallet) {
          await defiSdk.accounts.storeWallet({
            authenticationMethod: { ...EvmWalletViemClient },
          });
        }
        if (solanaWallet && !solanaDefiWallet) {
          await defiSdk.accounts.storeWallet({
            authenticationMethod: SolanWalletViemClient,
            solanaAddress: solanaWallet?.address,
          });
        }
      }
    } catch (error) {
      if ((error as Error).message) {
        setErrorMsg((error as Error).message);
      }
    }
  }, [setAccount, wallets.userWallets]);

  const onLoginSuccess = useCallback(
    async (user?: UserProfile) => {
      const token = auth.token;
      const currentUser = user || auth.authenticatedUser;

      if (token) {
        setToken(token);
        defiSdk.setJwt(token);
      }

      if (currentUser) {
        setIsAuthenticated(true);

        if (!currentUser.newUser) {
          setIsOnboarding(false);
        } else {
          if (wallets.userWallets.length === 0) {
            setIsOnboarding(true);
            await wallets.embedded.createWallet();

            createDefiUser();
          }
        }

        setUser(currentUser);

        getAccount();
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [auth.authenticatedUser, auth.token, wallets.userWallets.length],
  );
  const onLogout = useCallback(() => {
    clearUser();
    clearSwap();
    clearAuth();
    // There is a slight delay so existing entries don't get re-cached
    setTimeout(() => queryClient.clear(), 10);
    auth.logout();
  }, [auth, clearAuth, clearSwap, clearUser]);

  return {
    onLogout,
    onLoginSuccess,
    getAccount,
    errorMsg,
  };
};

export const useAutoLogout = () => {
  const { auth } = useDynamic();

  const clearUser = useUserStore(useShallow(state => state.clearUser));
  const clearAuth = useAuthStore(state => state.clearAuth);
  const clearSwap = useSwapStore(state => state.clearSwap);

  const autoLogout = useCallback(() => {
    clearUser();
    clearSwap();
    clearAuth();
    auth.logout();
  }, [auth, clearAuth, clearSwap, clearUser]);

  return {
    autoLogout,
  };
};
