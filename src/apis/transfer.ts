import { defiSdk } from '@/configs';
import {
  PrefetchTransferQuoteRequest,
  TransferRouteRequest,
} from '@defi-app/sdk/index';
import { useMutation, useQuery } from '@tanstack/react-query';
import { PublicKey } from '@solana/web3.js';
import { useUserStore } from '@/stores';
import { createQueryKeys } from '@lukemorales/query-key-factory';
import { MAX_COUNTDOWN_TIME } from '@/constants';
import { SwapErrorType, swapErrorClassification } from '@/utils/swap';
import { DefiApiError } from '@defi-app/sdk/services/DefiApiService/defi-api-service';
import { useInvalidatePortfolioQueries } from './account';

export const Transfers = createQueryKeys('transfers', {
  transferRoute: ({
    token,
    chainId,
    amount,
    evmAddress,
    solanaAddress,
    toAddress,
  }: Omit<TransferRouteRequest, 'solanaAddress'> & {
    solanaAddress: PublicKey | undefined;
  }) => ({
    queryKey: [
      token,
      chainId,
      amount,
      evmAddress,
      solanaAddress?.toBase58(),
      toAddress,
    ],
    queryFn: async ({ signal }) => {
      const routes = await defiSdk.routes.getTransferRoutes(
        {
          token,
          chainId,
          amount,
          evmAddress,
          solanaAddress: solanaAddress?.toBase58(),
          toAddress,
        },
        { signal },
      );
      if (!routes) throw new Error('Transfer routing failed');
      return routes;
    },
  }),
});

export const usePrefetchTransferQuote = () => {
  return useMutation({
    mutationFn: ({
      evmAddress,
      solanaAddress,
      token,
    }: PrefetchTransferQuoteRequest) =>
      defiSdk.routes.prefetchTransferQuote({
        evmAddress,
        solanaAddress,
        token,
      }),
  });
};

export const useTransferRoute = ({
  token,
  chainId,
  amount,
  toAddress,
  enabled,
  refetchInterval,
}: Omit<TransferRouteRequest, 'solanaAddress'> & {
  enabled: boolean;
  refetchInterval?: number;
}) => {
  const { account } = useUserStore();
  const wallets = account?.getWallets();

  return useQuery({
    ...Transfers.transferRoute({
      token,
      chainId,
      amount,
      evmAddress: wallets?.evmAddress || undefined,
      solanaAddress: wallets?.solanaAddress || undefined,
      toAddress,
    }),
    // Only refetch when we're on the destination step
    refetchInterval: refetchInterval
      ? refetchInterval
      : MAX_COUNTDOWN_TIME * 60000,
    retry: (failureCount, error) => {
      const errorType = swapErrorClassification(error);
      // If it is an input issue, routing issue or 404, don't retry
      if (
        errorType === SwapErrorType.ROUTING_FAIL ||
        (error instanceof DefiApiError &&
          error.status >= 400 &&
          error.status < 500)
      ) {
        return false;
      }
      return failureCount < 3;
    },
    enabled,
  });
};

export const useTransferMutation = () => {
  const { account } = useUserStore();
  const invalidateQueries = useInvalidatePortfolioQueries();

  return useMutation({
    mutationFn: async (
      params: Parameters<
        NonNullable<typeof account>['executionManager']['executeQuoteId']
      >[0],
    ) => {
      return account?.executionManager.executeQuoteId(params);
    },
  });
};
