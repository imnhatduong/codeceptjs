import { useQuery } from '@tanstack/react-query';

// Constants
import { API_ROUTES, QUERY_KEY } from '@/constants';

// Services
import { dynamicHttpClient } from '@/services/http-client';

export const useGetMFA = () => {
  // TODO: handle to resolve data, error, and loading
  return useQuery({
    queryKey: [QUERY_KEY.MFA],
    queryFn: async () => await dynamicHttpClient.get(API_ROUTES.GET_MFA),
  });
};
