import { API_ROUTES, QUERY_KEY } from '@/constants';
import { Transaction } from '@/interfaces';
import { httpClient } from '@/services';
import { CompletedRoute } from '@defi-app/sdk';
import { useQuery } from '@tanstack/react-query';

export const useGetTransaction = (params: {
  startDate?: string;
  endDate?: string;
  actionTypes?: string[];
  assets?: string[];
  wallets?: string[];
}) => {
  return useQuery({
    queryKey: [
      QUERY_KEY.USER_TRANSACTIONS,
      params.startDate,
      params.endDate,
      params.actionTypes,
      params.assets,
      params.wallets,
    ],
    queryFn: async () =>
      await httpClient.get<Transaction[]>(API_ROUTES.USER_TRANSACTIONS(params)),
  });
};

export const useGetTransactionDetail = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEY.USER_TRANSACTION_DETAIL, id],
    queryFn: async () =>
      await httpClient.get<CompletedRoute[]>(API_ROUTES.GET_ROUTE_DETAIL(id)),
    enabled: !!id,
  });
};
