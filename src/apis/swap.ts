import { useMutation } from '@tanstack/react-query';
import { API_ROUTES } from '@/constants';
import { CreateSwapPayload } from '@/interfaces';
import { httpClient } from '@/services/http-client';
import { getErrorMessage } from '@/utils';
import { ExtendedCompletedRoute, RouteResponseSelection } from '@defi-app/sdk/';

export const useCreateSwap = (
  onSuccess: (data: RouteResponseSelection) => void,
) => {
  const { error, ...rest } = useMutation({
    mutationFn: async (
      payload: CreateSwapPayload,
    ): Promise<RouteResponseSelection> =>
      await httpClient.post(API_ROUTES.SWAP, payload),
    onSuccess,
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};

export const useGetRouteDetail = (
  onSuccess: (data: ExtendedCompletedRoute[]) => void,
) => {
  const { error, ...rest } = useMutation({
    mutationFn: async (routeId: string): Promise<ExtendedCompletedRoute[]> => {
      const res: ExtendedCompletedRoute[] = await httpClient.get(
        API_ROUTES.GET_ROUTE_DETAIL(routeId),
      );
      await httpClient.put(API_ROUTES.CACHE_ROUTE_DETAIL(routeId), {});

      return res;
    },
    onSuccess,
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};
