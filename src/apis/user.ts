import { defiSdk } from '@/configs';
import { useDynamic } from '@/services';
import { useQuery } from '@tanstack/react-query';

export const useGetDefiUser = () => {
  const { auth } = useDynamic();
  const userId = auth.authenticatedUser?.userId;

  return useQuery({
    queryKey: [userId],
    queryFn: async ({ signal }) => {
      return defiSdk.accounts.getUserProfile({ signal });
    },
    enabled: !!userId,
  });
};
