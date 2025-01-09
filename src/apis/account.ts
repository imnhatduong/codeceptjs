import { useMutation, useQuery } from '@tanstack/react-query';
import { API_ROUTES, QUERY_KEY } from '@/constants';
import {
  DefiUser,
  HistoricUsdValue,
  PortfolioAsset,
  PortfolioDetails,
  UserProfileResponse,
} from '@/interfaces';
import { dynamicHttpClient, httpClient } from '@/services/http-client';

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
}: {
  evmAddress: string;
  solanaAddress: string;
}) => {
  return useQuery({
    queryKey: [QUERY_KEY.CHART_PORTFOLIO, evmAddress, solanaAddress],
    queryFn: async () =>
      await httpClient.get<HistoricUsdValue[]>(
        API_ROUTES.CHART_PORTFOLIO(evmAddress, solanaAddress),
      ),
    enabled: !!evmAddress || !!solanaAddress,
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
    queryFn: async () =>
      await httpClient.get<DefiUser>(API_ROUTES.USER_DEFI_PROFILE),
  });

export const useUpdateUserDustThreshold = () =>
  useMutation<
    { dustThreshold: number | null },
    Error,
    { dustThreshold: number | null }
  >({
    mutationFn: payload =>
      httpClient.put(API_ROUTES.USER_DUST_THRESHOLD, payload),
  });
