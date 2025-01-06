import { useQuery } from '@tanstack/react-query';
import { API_ROUTES, QUERY_KEY } from '@/constants';
import { PortfolioAsset } from '@/interfaces';
import { httpClient } from '@/services/http-client';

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
    queryKey: [QUERY_KEY.ACCOUNT_PORTFOLIO],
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
    queryKey: [QUERY_KEY.DETAIL_PORTFOLIO],
    queryFn: async () =>
      await httpClient.get<PortfolioAsset[]>(
        API_ROUTES.DETAIL_PORTFOLIO(evmAddress, solanaAddress),
      ),
    enabled: enabled && (!!evmAddress || !!solanaAddress),

    refetchInterval,
  });
};
