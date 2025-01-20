import { useMutation, useQuery } from '@tanstack/react-query';
import { API_ROUTES, QUERY_KEY } from '@/constants';
import { AssetDetail, AssetItem } from '@/interfaces';
import { httpClient } from '@/services/http-client';
import { getErrorMessage } from '@/utils';
import { defiSdk } from '@/configs';
import { ChainId } from '@defi-app/sdk/index';

export const useSearchAssetTokens = (query?: string, chainId?: string) =>
  useQuery({
    queryKey: [QUERY_KEY.ASSET_TOKENS, query, chainId],
    queryFn: async () =>
      await httpClient.get<AssetItem[]>(
        API_ROUTES.GET_ASSET_TOKENS(query, chainId),
      ),
  });

export const useTokenDetails = (token: string) =>
  useQuery({
    queryKey: [QUERY_KEY.TOKEN_DETAILS, token],
    queryFn: async () =>
      await httpClient.get<AssetDetail>(API_ROUTES.GET_TOKEN_DETAILS(token)),
  });

export const useGetTokenById = (onSuccess?: (data: AssetDetail) => void) => {
  const { error, ...rest } = useMutation({
    mutationFn: async (token: string) =>
      await httpClient.get<AssetDetail>(API_ROUTES.GET_TOKEN_DETAILS(token)),
    onSuccess,
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};

export const useSearchDefiAssetToken = (query: string, chainId?: ChainId) =>
  useQuery({
    queryKey: [query, chainId],
    queryFn: async ({ signal }) => {
      return defiSdk.assets.search(query, { signal, chainId });
    },
  });

export const useGetDefiTokenDetails = (assetId: string) =>
  useQuery({
    queryKey: [assetId],
    queryFn: async ({ signal }) => {
      const asset = await defiSdk.assets.assetDetails(assetId, { signal });
      if (!asset) throw new Error('Asset not found');
      return { asset };
    },
    enabled: !!assetId,
  });
