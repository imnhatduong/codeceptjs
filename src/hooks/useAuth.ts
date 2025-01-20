import { useCallback, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { mainnet } from 'viem/chains';
import { UserProfile } from '@dynamic-labs/types';

// Services
import { dynamicClient, useDynamic } from '@/services';

// Configs
import { defiSdk } from '@/configs';
import { queryClient } from '@/configs';

// Types
import {
  AuthenticationMethod,
  DefiAppWallet,
  ISolanaSigner,
} from '@defi-app/sdk/defi-app-sdk-types';
import { ChainType } from '@defi-app/sdk/index';

// Stores
import { useAuthStore, useSwapStore, useUserStore } from '@/stores';

// Apis
import {
  useCreateDefiUser,
  useGetDefiWallets,
  useActivateWallet,
  useSaveUserWallet,
} from '@/apis';

export const useAuth = () => {
  const { auth, wallets } = useDynamic();
  const { mutateAsync: createDefiUser } = useCreateDefiUser();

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
  const { mutateAsync: activateWallet } = useActivateWallet();
  const { mutateAsync: saveUserWallet } = useSaveUserWallet();

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { data: defiWallets } = useGetDefiWallets();

  const getEvmWalletForDynamicWallet = async (
    dynamicWallet: any,
    defiAppWallet?: DefiAppWallet,
  ): Promise<{
    wallet: AuthenticationMethod | undefined;
    caseLabel: string;
  }> => {
    if (await dynamicWallet.isConnected()) {
      // This shouldn't normally occur, I've added it as a temporary workaround for the backend not setting
      // isEmbedded due to it not having been merged yet
      if (dynamicWallet.connector?.isEmbeddedWallet) {
        return {
          wallet: dynamicWallet,
          caseLabel:
            'Embedded EVM wallet (fallback, BE did not report it was embedded)',
        };
      }
      const walletClient = await dynamicWallet.getWalletClient();
      if (!walletClient.account) {
        return {
          wallet: undefined,
          caseLabel: `Wallet ${dynamicWallet.address} does not have an account in the wallet client`,
        };
      }
      return {
        wallet: walletClient,
        caseLabel: 'Connected EVM wallet',
      };
    } else if (defiAppWallet) {
      return {
        wallet: {
          chainType: ChainType.EVM,
          eoaSignerAddress: defiAppWallet.eoaSignerAddress!,
          publicAddress: defiAppWallet.publicAddress,
          getClient: async () => {
            await dynamicWallet.sync();
            return await dynamicWallet.getWalletClient();
          },
        },
        caseLabel: 'Deferred EVM wallet',
      };
    } else {
      return {
        wallet: undefined,
        caseLabel: 'No EVM wallet',
      };
    }
  };

  const getEvmWallet = useCallback(
    async (defiWallets: DefiAppWallet[]) => {
      const activeEvmWallet = defiWallets?.find(
        wallet => wallet.chainType === 'evm' && wallet.isActive,
      );
      const embeddedEvmWallet = activeEvmWallet?.isEmbedded
        ? activeEvmWallet
        : null;

      if (embeddedEvmWallet) {
        const dynamicWallet = wallets.userWallets.find(
          wallet => wallet.address === embeddedEvmWallet.eoaSignerAddress,
        );

        if (dynamicWallet) {
          const EvmWalletViemClient =
            await dynamicClient.viem.createWalletClient({
              wallet: dynamicWallet,
            });
          return {
            wallet: dynamicWallet,
            caseLabel: 'Embedded EVM wallet',
            connector: EvmWalletViemClient,
          };
        }
      }

      if (activeEvmWallet) {
        const activeDynamicWallet = wallets.userWallets.find(
          wallet => wallet.address === activeEvmWallet.eoaSignerAddress,
        );
        if (!activeDynamicWallet) {
          throw new Error('Active wallet not found in user wallets');
        }
        const { wallet, caseLabel } = await getEvmWalletForDynamicWallet(
          activeDynamicWallet,
          activeEvmWallet,
        );
        if (wallet) {
          const EvmWalletViemClient =
            await dynamicClient.viem.createWalletClient({
              wallet: wallet,
              chain: mainnet,
            });

          return {
            wallet,
            caseLabel: `Active ${caseLabel}`,
            connector: EvmWalletViemClient,
          };
        }
      }

      return { wallet: undefined, caseLabel: 'No EVM wallet' };
    },
    [defiSdk, wallets, dynamicClient],
  );

  const getSolanaWallet = useCallback(async (defiWallets: DefiAppWallet[]) => {
    const solanaWallets = wallets.userWallets.filter(
      wallet => wallet.chain === 'SOL',
    );

    const activeSolanaWallet = defiWallets?.find(
      wallet => wallet.chainType === 'svm' && wallet.isActive,
    );

    const solanaWallet = solanaWallets.find(
      wallet =>
        !activeSolanaWallet ||
        activeSolanaWallet.publicAddress === wallet.address,
    );

    if (!solanaWallet) {
      return { signer: undefined, caseLabel: 'No Solana wallet' };
    }

    const signer = await dynamicClient.solana.getSigner({
      wallet: solanaWallet,
    });

    return {
      signer,
      caseLabel: `Connected Solana wallet`,
    };
  }, []);

  const getExistAccount = async () => {
    try {
      const defiWallets = await defiSdk.accounts.getUserWallets();

      const [{ signer: solanaWallet }, { connector: evmConnector }] =
        await Promise.all([
          getSolanaWallet(defiWallets),
          getEvmWallet(defiWallets),
        ]);

      const newAccount = await defiSdk.accounts.createAccount({
        smartAccountAuthMethod: evmConnector,
        solanaWallet: solanaWallet as unknown as ISolanaSigner,
      });

      setAccount(newAccount);
    } catch (error) {
      if ((error as Error).message) {
        setErrorMsg((error as Error).message);
      }
    }
  };

  const createDefiWallet = async (defiWallets?: DefiAppWallet[]) => {
    try {
      const activeWallets = defiWallets?.filter(wallet => wallet.isActive);
      const hasActiveSolanaWallet = activeWallets?.some(
        w => w.chainType === ChainType.SVM,
      );
      const hasActiveEvmWallet = activeWallets?.some(
        w => w.chainType === ChainType.EVM,
      );
      if (hasActiveSolanaWallet && hasActiveEvmWallet) return;

      const connectedByWalletId = Object.fromEntries(
        await Promise.all(
          wallets.userWallets.map(async wallet => {
            return [wallet.id, true];
          }),
        ),
      );

      const connectedWallets = wallets.userWallets.filter(
        wallet => connectedByWalletId[wallet.id] && wallet.isAuthenticated,
      );

      if (connectedWallets.length === 0) return;

      await Promise.all([
        (async () => {
          if (hasActiveEvmWallet) return;
          const connectedEvmWallet = connectedWallets.find(
            wallet => wallet.chain === 'EVM',
          );
          if (!connectedEvmWallet) return;

          const existingDefiWallet = defiWallets?.find(
            wallet => wallet.eoaSignerAddress === connectedEvmWallet.address,
          );
          if (existingDefiWallet) {
            return activateWallet(existingDefiWallet.publicAddress);
          }
          const EvmWalletViemClient =
            await dynamicClient.viem.createWalletClient({
              wallet: connectedEvmWallet,
              chain: mainnet,
            });

          return await saveUserWallet([
            {
              authenticationMethod: EvmWalletViemClient,
              createActive: true,
              isEmbedded: true,
            },
          ]);
        })(),
        (async () => {
          if (hasActiveSolanaWallet) return;
          const connectedSolanaWallet = connectedWallets.find(
            wallet => wallet.chain === 'SOL',
          );
          if (!connectedSolanaWallet) return;

          const existingDefiWallet = defiWallets?.find(
            wallet => wallet.eoaSignerAddress === connectedSolanaWallet.address,
          );
          if (existingDefiWallet) {
            return activateWallet(existingDefiWallet.publicAddress);
          }

          const solonaSigner = await dynamicClient.solana.getSigner({
            wallet: connectedSolanaWallet,
          });
          return await saveUserWallet([
            {
              authenticationMethod: solonaSigner,
              solanaAddress: connectedSolanaWallet.address,
              createActive: true,
              isEmbedded: true,
            },
          ]);
        })(),
      ]);
    } catch (error) {
      if ((error as Error).message) {
        setErrorMsg((error as Error).message);
      }
    }
  };

  const getAccount = useCallback(
    async (defiWallets: DefiAppWallet[]) => {
      try {
        const [{ signer: solanaWallet }, { connector: evmConnector }] =
          await Promise.all([
            getSolanaWallet(defiWallets),
            getEvmWallet(defiWallets),
          ]);

        if (!defiWallets || defiWallets.length < 2) {
          createDefiWallet(defiWallets);
        }

        if (evmConnector && solanaWallet) {
          const newAccount = await defiSdk.accounts.createAccount({
            smartAccountAuthMethod: evmConnector,
            solanaWallet: solanaWallet as unknown as ISolanaSigner,
          });

          setAccount(newAccount);
        }
      } catch (error) {
        if ((error as Error).message) {
          setErrorMsg((error as Error).message);
        }
      }
    },
    [setAccount, wallets.userWallets, defiWallets],
  );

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

            await createDefiUser();

            createDefiWallet();
          }
        }

        setUser(currentUser);
      }
    },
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
    getExistAccount,
    createDefiWallet,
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
