import { defiSdk } from '@/configs';
import { useDynamic } from '@/services';
import { createQueryKeys } from '@lukemorales/query-key-factory';
import {
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
} from '@tanstack/react-query';
import { useDebounceValue } from 'tamagui';

export const Points = createQueryKeys('points', {
  degenProfile: (userId: string) => ({
    queryKey: [userId],
    queryFn: async ({ signal }) => {
      return defiSdk.accounts.getDegenProfile({ signal });
    },
  }),
  topFactions: () => ({
    queryKey: ['top-factions'],
    queryFn: async () => {
      return defiSdk.arena.getFactions();
    },
  }),
  totalXP: () => ({
    queryKey: ['total-xp'],
    queryFn: async () => {
      const result = await defiSdk.arena.getTotalXP();
      return result.totalXP;
    },
  }),
  searchFactions: ({ query }: { query: string }) => ({
    queryKey: [query],
    queryFn: async () => {
      return (await defiSdk.arena.getFactions(query)) || [];
    },
  }),
  referralCode: (referralCode: string) => ({
    queryKey: [referralCode],
    queryFn: async () => {
      const validResponse = await defiSdk.accounts.checkReferralCodeValid({
        referralCode,
      });
      return validResponse;
    },
  }),
});

export const useInvalidateDegenProfile = () => {
  const queryClient = useQueryClient();

  return () =>
    queryClient.invalidateQueries({ queryKey: Points.degenProfile._def });
};

export const useUserUsername = () => {
  const { auth } = useDynamic();
  const userId = auth.authenticatedUser?.userId;

  const { data, isLoading } = useQuery({
    ...Points.degenProfile(userId || ''),
    enabled: !!userId,
  });

  return { data: data?.username, isLoading };
};

export const useUserPoints = () => {
  const { auth } = useDynamic();
  const userId = auth.authenticatedUser?.userId;

  const { data, isLoading, isFetched, isFetchedAfterMount } = useQuery({
    ...Points.degenProfile(userId || ''),
    enabled: !!userId,
  });

  return { data: data?.totalPoints, isLoading, isFetched, isFetchedAfterMount };
};

export const useTotalXP = () =>
  useQuery({
    ...Points.totalXP(),
  });

export const useUserFaction = () => {
  const { auth } = useDynamic();
  const userId = auth.authenticatedUser?.userId;

  const { data, isLoading } = useQuery({
    ...Points.degenProfile(userId || ''),
    enabled: !!userId,
  });

  return { data: data?.faction, isLoading };
};

export const useIsUserEnrolledInArena = () => {
  const { auth } = useDynamic();
  const userId = auth.authenticatedUser?.userId;

  const { data, isLoading, isFetched } = useQuery({
    ...Points.degenProfile(userId || ''),
    enabled: !!userId,
  });

  return {
    data: data?.enrolledInDegenArena && !!data?.username,
    isLoading,
    isFetched,
  };
};

export const useSuspenseIsUserEnrolledInArena = () => {
  const { auth } = useDynamic();
  const userId = auth.authenticatedUser?.userId;

  const { data, isLoading, isFetched } = useSuspenseQuery({
    ...Points.degenProfile(userId || ''),
  });

  return {
    data: data?.enrolledInDegenArena && !!data?.username,
    isLoading,
    isFetched,
  };
};

export const useEnrollArena = (onSuccess?: () => void) => {
  const invalidateDegenProfile = useInvalidateDegenProfile();

  return useMutation({
    mutationFn: async () => {
      await defiSdk.accounts.enrollInDegenArena();
    },
    onSuccess: () => {
      invalidateDegenProfile();
      onSuccess?.();
    },
  });
};

export const useSetDegenUsername = ({
  onSuccess,
}: {
  onSuccess: () => void;
}) => {
  const invalidateDegenProfile = useInvalidateDegenProfile();

  return useMutation({
    mutationFn: async (username: string) => {
      await defiSdk.accounts.setDegenArenaUsername(username);
    },
    onSuccess: async () => {
      await invalidateDegenProfile();
      onSuccess();
    },
  });
};

export const useCheckUsernameValid = () => {
  const cache = new Map<
    string,
    Awaited<ReturnType<typeof defiSdk.accounts.checkUsernameValid>>
  >();

  const { mutateAsync: checkUsername, isPending } = useMutation({
    mutationFn: async (username: string) => {
      if (cache.has(username)) {
        return cache.get(username)!;
      }
      const result = await defiSdk.accounts.checkUsernameValid({ username });
      cache.set(username, result!);
      return result;
    },
  });

  const debouncedCheckUsername = useDebounceValue(checkUsername, 500);

  return { mutateAsync: debouncedCheckUsername, isPending };
};

export const useTopFactions = () =>
  useQuery({
    ...Points.topFactions(),
  });

export const useSearchFactions = (query: string) =>
  useQuery({
    ...Points.searchFactions({ query }),
  });

export const useLeaveFaction = (onSuccess?: () => void) => {
  const invalidateDegenProfile = useInvalidateDegenProfile();

  return useMutation({
    mutationFn: () => {
      return defiSdk.accounts.leaveCurrentFaction();
    },
    onSuccess: () => {
      onSuccess?.();
      invalidateDegenProfile();
    },
  });
};

export const useJoinFaction = ({
  invalidateTopFactions,
  onSuccessCallback = () => {},
}: {
  invalidateTopFactions?: boolean;
  onSuccessCallback?: () => void;
} = {}) => {
  const invalidateDegenProfile = useInvalidateDegenProfile();
  const invalidateTopFactionsQueries = useInvalidateTopFactionsQueries();

  return useMutation({
    mutationFn: (factionId: string) => {
      return defiSdk.accounts.joinFaction(factionId);
    },
    onSuccess: () => {
      onSuccessCallback();
      invalidateDegenProfile();
      if (invalidateTopFactions) invalidateTopFactionsQueries();
    },
  });
};

export const useInvalidateTopFactionsQueries = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({
      queryKey: Points.topFactions._def,
      refetchType: 'all',
      exact: false,
    });
  };
};

export const useReferralCodeValid = ({
  referralCode,
  enabled,
}: {
  referralCode: string;
  enabled: boolean;
}) =>
  useQuery({
    ...Points.referralCode(referralCode),
    enabled,
  });
