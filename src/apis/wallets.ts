import { useQuery } from '@tanstack/react-query';
import { API_ROUTES, QUERY_KEY } from '@/constants';
import { httpClient } from '@/services/http-client';
import { Wallet } from '@/interfaces/wallets';
import { Accounts } from './account';
import { useDynamic } from '@/services';

export const useGetWallets = (enabled?: boolean) =>
  useQuery({
    queryKey: [QUERY_KEY.GET_WALLETS],
    queryFn: async () => await httpClient.get<Wallet[]>(API_ROUTES.GET_WALLETS),
    enabled,
  });

export const useGetDefiWallets = (enabled?: boolean) => {
  const {
    auth: { authenticatedUser },
  } = useDynamic();

  return useQuery({
    ...Accounts.wallets(authenticatedUser?.userId || ''),
    enabled,
  });
};
