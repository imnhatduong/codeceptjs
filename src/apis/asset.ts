import { useQuery } from '@tanstack/react-query';
import { API_ROUTES, QUERY_KEY } from '@/constants';
import { AssetItem } from '@/interfaces';
import { httpClient } from '@/services/http-client';

export const useSearchAssetTokens = (query?: string, chainId?: string) =>
  useQuery({
    queryKey: [QUERY_KEY.ASSET_TOKENS, query, chainId],
    queryFn: async () =>
      await httpClient.get<AssetItem[]>(
        API_ROUTES.GET_ASSET_TOKENS(query, chainId),
      ),
  });
