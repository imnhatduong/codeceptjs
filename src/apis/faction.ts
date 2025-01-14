import { QUERY_KEY } from '@/constants';
import { useQuery } from '@tanstack/react-query';
import { MOCK_FACTIONS } from '@/mocks/factions';

export const useSearchFactions = (query?: string) =>
  useQuery({
    queryKey: [QUERY_KEY.FACTION, query],
    queryFn: async () => {
      // Filter factions if query exists
      if (query) {
        return MOCK_FACTIONS.filter(faction =>
          faction.name.toLowerCase().includes(query.toLowerCase()),
        );
      }
      return MOCK_FACTIONS;
    },
  });
