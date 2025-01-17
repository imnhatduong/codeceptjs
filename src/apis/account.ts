import {
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
} from '@tanstack/react-query';
import { API_ROUTES, QUERY_KEY } from '@/constants';
import {
  DefiUser,
  HistoricUsdValue,
  PortfolioDetails,
  UserProfileResponse,
} from '@/interfaces';
import { dynamicHttpClient, httpClient } from '@/services/http-client';
import { defiSdk, queryClient } from '@/configs';
import { createQueryKeys } from '@lukemorales/query-key-factory';
import {
  Account,
  AccountType,
  ChainType,
  CompletedActionType,
  PortfolioAsset,
  UnindexedAsset,
} from '@defi-app/sdk';
import { useAccount } from '@/hooks';
import { useSwapStore, useUserStore } from '@/stores';
import { useMemo } from 'react';
import { sumBy } from '@/utils';

export const useAccountPortfolio = ({
  evmAddress,
  solanaAddress,
  refetchInterval,
  enabled = true,
}: {
  evmAddress: string;
  solanaAddress: string;
  refetchInterval?: number;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: [QUERY_KEY.ACCOUNT_PORTFOLIO, evmAddress, solanaAddress],
    queryFn: async () =>
      await httpClient.get<PortfolioAsset[]>(
        API_ROUTES.ACCOUNT_PORTFOLIO(evmAddress, solanaAddress),
      ),
    enabled: enabled && (!!evmAddress || !!solanaAddress),

    refetchInterval,
  });
};

export const useDetailPortfolio = ({
  evmAddress,
  solanaAddress,
  refetchInterval,
  enabled = true,
}: {
  evmAddress: string;
  solanaAddress: string;
  refetchInterval?: number;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: [QUERY_KEY.DETAIL_PORTFOLIO, evmAddress, solanaAddress],
    queryFn: async () =>
      await httpClient.get<PortfolioDetails>(
        API_ROUTES.DETAIL_PORTFOLIO(evmAddress, solanaAddress),
      ),
    enabled: enabled && (!!evmAddress || !!solanaAddress),

    refetchInterval,
  });
};

export const useValueChangePortfolio = ({
  evmAddress,
  solanaAddress,
  refetchInterval,
  enabled = true,
}: {
  evmAddress: string;
  solanaAddress: string;
  refetchInterval?: number;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: [QUERY_KEY.CHART_PORTFOLIO, evmAddress, solanaAddress],
    queryFn: async () =>
      await httpClient.get<HistoricUsdValue[]>(
        API_ROUTES.CHART_PORTFOLIO(evmAddress, solanaAddress),
      ),
    enabled: enabled && (!!evmAddress || !!solanaAddress),
    refetchInterval,
  });
};

export const useGetUserProfile = () =>
  useQuery({
    queryKey: [QUERY_KEY.USER_PROFILE],
    queryFn: async () =>
      await dynamicHttpClient.get<UserProfileResponse>(API_ROUTES.USER_PROFILE),
  });

export const useGetUserDefiProfile = () =>
  useQuery({
    queryKey: [QUERY_KEY.USER_DEFI_PROFILE],
    queryFn: async () => defiSdk.accounts.getUserProfile(),
  });

export const useUpdateUserDustThreshold = () =>
  useMutation<void, Error, number | null>({
    mutationFn: dustThreshold =>
      defiSdk.accounts.setUserDustThreshold(dustThreshold),
  });

export const useUpdateUserSlippage = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number | null>({
    mutationFn: slippage => defiSdk.accounts.setUserSlippage(slippage),
    onSuccess: (_, slippage) => {
      queryClient.setQueryData(
        [QUERY_KEY.USER_DEFI_PROFILE],
        (oldData: DefiUser) => ({
          ...oldData,
          slippage,
        }),
      );
    },
  });
};

export const Accounts = createQueryKeys('accounts', {
  wallets: (userId: string) => ({
    queryKey: [userId],
    queryFn: () => {
      return defiSdk.accounts.getUserWallets();
    },
  }),
  portfolio: (account: Account | undefined) => ({
    queryKey: [account?.getWallets() || ''],
    queryFn: async () => {
      if (!account) throw new Error('Account not provided');
      return account.getPortfolio();
    },
  }),
  portfolioDetails: (account: Account | undefined) => ({
    queryKey: [account?.getWallets() || ''],
    queryFn: async () => {
      if (!account) throw new Error('Account not provided');
      return account.getPortfolioDetails();
    },
  }),
  portfolioDayPerformance: (account: Account | undefined) => ({
    queryKey: [account?.getWallets() || ''],
    queryFn: async () => {
      if (!account) throw new Error('Account not provided');
      return account.getPortfolioUsdChange();
    },
  }),

  smartAccountTokens: (account: Account | undefined) => ({
    queryKey: ['stuckTokens', account?.getWallets() || ''],
    queryFn: async () => {
      if (!account) throw new Error('Account not provided');
      return account.getPortfolioDetails({
        accountChain: ChainType.EVM,
        accountType: AccountType.SMART_ACCOUNT,
      });
    },
  }),

  transactions: ({
    account,
    startDate,
    endDate,
    actionTypes,
    assetIds,
  }: {
    account: Account | undefined;
  } & TransactionFilters) => ({
    queryKey: [
      account?.getWallets() || '',
      startDate,
      endDate,
      actionTypes,
      assetIds,
    ],
    queryFn: async ({ signal }) => {
      if (!account) throw new Error('Account not provided');
      return account.getCompletedActions({
        startDate,
        endDate,
        actionTypes,
        assets: assetIds,
        signal,
      });
    },
  }),
});

export function useDefiAccountPortfolio({
  refetchInterval,
  enabled = true,
}: {
  refetchInterval?: number;
  enabled?: boolean;
} = {}) {
  const { activeQuoteId } = useSwapStore();
  const { account } = useUserStore();

  return useQuery({
    ...Accounts.portfolio(account),
    enabled: enabled && !!account,
    // Until we have optimistic swaps, we want to pause refetching the portfolio while swapping so users don't see
    // a temporary state where they are missing an asset while it is bridging
    refetchInterval: activeQuoteId ? false : refetchInterval,
  });
}

export function useDefiAccountPortfolioDetails({
  refetchInterval,
  enabled = true,
}: {
  refetchInterval?: number;
  enabled?: boolean;
} = {}) {
  const { activeQuoteId } = useSwapStore();
  const { account } = useUserStore();
  return useQuery({
    ...Accounts.portfolioDetails(account),
    enabled: enabled && !!account,
    // Until we have optimistic swaps, we want to pause refetching the portfolio while swapping so users don't see
    // a temporary state where they are missing an asset while it is bridging
    refetchInterval: activeQuoteId ? false : refetchInterval,
  });
}

export function useSuspenseAccountPortfolio() {
  const { account } = useUserStore();
  return useSuspenseQuery({ ...Accounts.portfolio(account) });
}

export function useAssetBalance(assetId: string | undefined) {
  const { account } = useUserStore();
  const { data, isLoading } = useQuery({
    ...Accounts.portfolio(account),
    enabled: !!account && !!assetId,
  });

  if (isLoading) return { isLoading: true, balance: '0' };
  if (!data) return { isLoading: false, balance: '0' };
  return {
    isLoading: false,
    balance: data.assets.find(a => a.id === assetId)?.amount || '0',
  };
}

export function useAccountPortfolioCache() {
  const { account } = useUserStore();
  return useMutation({
    mutationFn: async () => {
      if (!account) throw new Error('Account not provided');
      await account.updateBalanceCache();
      return {};
    },
    onError: error => {
      console.error('Error updating balance cache:', error);
    },
  });
}

export function useUpdateUnindexedAssetsCache() {
  const { account } = useUserStore();
  return useMutation({
    mutationFn: async (unindexedAssets: UnindexedAsset[]) => {
      if (!account) throw new Error('Account not provided');
      return account.updateUnindexedAssetsCache(unindexedAssets);
    },
  });
}

export function useSmartAccountTokens({
  enabled = true,
}: { enabled?: boolean } = {}) {
  const { account } = useUserStore();
  return useQuery({
    ...Accounts.smartAccountTokens(account),
    enabled: enabled && !!account,
  });
}

export function useBatchRecoverTokens(
  onSuccessCallback: () => void = () => {},
) {
  const { account } = useUserStore();

  return useMutation({
    mutationFn: async () => {
      if (!account) throw new Error('Account not provided');
      return account.executionManager.batchRecoverTokens();
    },
    onSuccess: () => {
      onSuccessCallback();
      return queryClient.invalidateQueries({
        queryKey: Accounts.smartAccountTokens._def,
      });
    },
  });
}

export function useRecoverableTokens({
  enabled = true,
  onSuccessCallback = () => {},
}: { enabled?: boolean; onSuccessCallback?: () => void } = {}) {
  const { data: smartAccountTokens } = useSmartAccountTokens({ enabled });

  const totalStuckTokensUSD = useMemo(() => {
    if (!smartAccountTokens || smartAccountTokens.length === 0) return '0';
    const total = sumBy(
      smartAccountTokens.filter(token => token.usd_amount > 1 && token.amount),
      token => token.usd_amount,
    );
    return total.toFixed(2);
  }, [smartAccountTokens]);

  const { mutate: recoverTokens, isPending: isRecoveryPending } =
    useBatchRecoverTokens(onSuccessCallback);

  return {
    totalStuckTokensUSD,
    recoverTokens,
    isRecoveryPending,
  };
}

export interface TransactionFilters {
  startDate?: string;
  endDate?: string;
  actionTypes?: CompletedActionType[];
  assetIds?: string[];
}

export function useAccountTransactions(
  { startDate, endDate, actionTypes, assetIds }: TransactionFilters = {},
  options: { enabled?: boolean } = {},
) {
  const { account } = useUserStore();
  return useQuery({
    ...Accounts.transactions({
      account,
      startDate,
      endDate,
      actionTypes,
      assetIds,
    }),
    enabled: !!account && (options.enabled ?? true),
  });
}

export function invalidateAccountChain() {
  return queryClient.invalidateQueries({
    queryKey: ['account-chain'],
  });
}

export function useAccountChain() {
  const { account, isEoa } = useAccount();

  return useQuery({
    queryKey: ['account-chain', account?.getWallets() || ''],
    queryFn: async () => {
      if (!account) throw new Error('Account not provided');
      return account.getConnectedChain();
    },
    enabled: !!account && isEoa,
  });
}

export function useInvalidatePortfolioQueries() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: Accounts.portfolioDetails._def,
      }),
      queryClient.invalidateQueries({ queryKey: Accounts.portfolio._def }),
      queryClient.invalidateQueries({
        queryKey: Accounts.portfolioDayPerformance._def,
      }),
      queryClient.invalidateQueries({ queryKey: Accounts.transactions._def }),
    ]);
}

export function useSaveUserWallet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (
      params: Parameters<(typeof defiSdk)['accounts']['storeWallet']>,
    ) => {
      await defiSdk.accounts.storeWallet(...params);
    },
    onSuccess: () => {
      // It is important that this is returned so awaiting the mutation will wait for the invalidation to occur as well.
      // useAccountContextData relies on this to work correctly when saving wallets after a user initially registers
      // because it will otherwise mark the address as not saving before the wallets have reloaded and will think
      // it wasn't created and try again
      return queryClient.invalidateQueries({ queryKey: Accounts.wallets._def });
    },
  });
}

export function useActivateWallet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (publicAddress: string) => {
      await defiSdk.accounts.activateWallet(publicAddress);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: Accounts.wallets._def });
    },
  });
}
