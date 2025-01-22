import { createQueryKeys } from '@lukemorales/query-key-factory';
import { PublicKey } from '@solana/web3.js';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Account } from '@defi-app/sdk';
import { DefiApiError } from '@defi-app/sdk/services/DefiApiService/defi-api-service';
import { defiSdk } from '@/configs';
import { validateSolanaAddress } from '@/utils';
import { useUserStore } from '@/stores';
import { swapErrorClassification, SwapErrorType } from '@/utils/swap';
import { useInvalidatePortfolioQueries } from '@/apis';

function validateGluedFlow({
  account,
  fromToken,
  sourceAssetAddress,
}: {
  account: Account | undefined;
  fromToken: string;
  sourceAssetAddress?: string;
}) {
  const isGluedFlow = !!account?.isEoaSigner();
  const { eoaSignerAddress } = account?.getWallets() || {};
  const isSolanaAsset =
    (sourceAssetAddress && validateSolanaAddress(sourceAssetAddress)) ||
    (!sourceAssetAddress && fromToken === 'solana');

  if (isGluedFlow) {
    if (!eoaSignerAddress) {
      throw new Error('eoaSignerAddress is required when using glued flow');
    }
    if (!isSolanaAsset && !sourceAssetAddress) {
      throw new Error('sourceAssetAddress is required when using glued flow');
    }
  }

  return { isGluedFlow, eoaSignerAddress, isSolanaAsset };
}

export const Swaps = createQueryKeys('swaps', {
  route: ({
    fromToken,
    toToken,
    sourceAssetAddress,
    amount,
    evmAddress,
    solanaAddress,
    sourceChainId,
    slippage,
    account,
  }: {
    fromToken: string;
    toToken: string;
    amount: string;
    sourceAssetAddress?: string;
    evmAddress?: string;
    solanaAddress?: PublicKey | undefined;
    slippage?: number;
    sourceChainId?: number;
    account: Account | undefined;
  }) => ({
    queryKey: [
      fromToken,
      toToken,
      amount,
      evmAddress,
      solanaAddress,
      sourceAssetAddress,
      slippage,
      sourceChainId,
      account?.getWallets(),
    ],
    queryFn: async ({ signal }) => {
      const { isGluedFlow, eoaSignerAddress, isSolanaAsset } =
        validateGluedFlow({
          account,
          fromToken,
          sourceAssetAddress,
        });

      const routes = await defiSdk.routes.getSwapRoutes(
        {
          evmAddress,
          solanaAddress: solanaAddress?.toBase58(),
          fromToken,
          toToken,
          amount,
          slippage,
          ...(isGluedFlow && {
            destinationEvmAddress: eoaSignerAddress,
          }),
          ...(isGluedFlow &&
            !isSolanaAsset && {
              account,
              gluedParams: {
                sourceChainId,
                // Let's let the SDK deal with it
                sourceAssetAddress: sourceAssetAddress!,
              },
            }),
        },
        { signal },
      );

      if (!routes) throw new Error('Routing failed');
      return routes;
    },
  }),

  routeFlow: ({
    quoteId,
    account,
  }: {
    quoteId: string;
    account: Account | undefined;
  }) => {
    return {
      queryKey: ['routeFlow', quoteId, account?.getWallets()],
      queryFn: async ({ signal }) => {
        if (!account) throw new Error('Account not provided');
        return account.getCompletedRoutes({ quoteId, signal });
      },
    };
  },

  prefetchRoute: ({
    fromToken,
    toToken,
    sourceAssetAddress,
    evmAddress,
    solanaAddress,
    sourceChainId,
    slippage,
    account,
  }: {
    fromToken: string;
    toToken: string;
    sourceAssetAddress?: string;
    evmAddress?: string;
    solanaAddress?: PublicKey | undefined;
    sourceChainId?: number;
    slippage?: number;
    account: Account | undefined;
  }) => ({
    queryKey: [
      fromToken,
      toToken,
      evmAddress,
      solanaAddress,
      sourceAssetAddress,
      slippage,
      account?.getWallets(),
    ],
    queryFn: async ({ signal }) => {
      const { isGluedFlow, eoaSignerAddress, isSolanaAsset } =
        validateGluedFlow({
          account,
          fromToken,
          sourceAssetAddress,
        });

      const prefetchRoutes = {
        evmAddress,
        solanaAddress: solanaAddress?.toBase58(),
        fromToken,
        toToken,
        slippage,
        ...(isGluedFlow && {
          destinationEvmAddress: eoaSignerAddress,
        }),
        ...(isGluedFlow &&
          !isSolanaAsset && {
            account,
            gluedParams: {
              sourceChainId,
              // Let's let the SDK deal with it
              sourceAssetAddress: sourceAssetAddress!,
            },
          }),
      };

      await defiSdk.routes.prefetchSwapQuote(prefetchRoutes, {
        signal,
      });

      return { success: true };
    },
  }),
});

export function useSwapRoute({
  fromToken,
  toToken,
  fromTokenAddress,
  fromChainId,
  slippage,
  amount,
  enabled,
}: {
  fromToken: string;
  fromTokenAddress?: string;
  fromChainId?: string;
  toToken: string;
  slippage?: number;
  amount: string;
  enabled: boolean;
}) {
  const { account } = useUserStore();
  const wallets = account?.getWallets();

  return useQuery({
    ...Swaps.route({
      fromToken,
      toToken,
      sourceAssetAddress: fromTokenAddress,
      amount,
      sourceChainId: fromChainId ? Number.parseInt(fromChainId) : undefined,
      slippage,
      ...wallets,
      account,
    }),
    enabled,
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
  });
}

export function useSwapRouteFlow({
  quoteId,
  enabled,
}: {
  quoteId: string | null | undefined;
  enabled?: boolean;
}) {
  const { account } = useUserStore();

  return useQuery({
    ...Swaps.routeFlow({ quoteId: quoteId || '', account }),
    enabled: !!(account && quoteId) && (enabled === undefined ? true : enabled),
  });
}

export function useSwapMutation() {
  const { account } = useUserStore();
  const invalidateQueries = useInvalidatePortfolioQueries();

  return useMutation({
    mutationFn: async (
      params: Parameters<
        NonNullable<typeof account>['executionManager']['executeQuoteId']
      >[0],
    ) => {
      if (!account) throw new Error('Account not provided');

      return account.executionManager.executeQuoteId(params);
    },
    onSuccess: async () => {
      invalidateQueries();
    },
  });
}

export function usePrefetchSwapRoute({
  fromToken,
  toToken,
  fromTokenAddress,
  fromChainId,
  slippage,
  enabled,
}: {
  fromToken: string;
  fromTokenAddress?: string;
  fromChainId?: string;
  toToken: string;
  slippage?: number;
  enabled: boolean;
}) {
  const { account } = useUserStore();
  const wallets = account?.getWallets();

  return useQuery({
    ...Swaps.prefetchRoute({
      fromToken,
      toToken,
      sourceAssetAddress: fromTokenAddress,
      sourceChainId: fromChainId ? Number.parseInt(fromChainId) : undefined,
      slippage,
      ...wallets,
      account,
    }),
    enabled,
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
  });
}

export function usePreconfirmQuote() {
  const { account } = useUserStore();
  return useMutation({
    mutationFn: async (quoteId: string) => {
      return account?.executionManager.preconfirmQuote(quoteId);
    },
  });
}
