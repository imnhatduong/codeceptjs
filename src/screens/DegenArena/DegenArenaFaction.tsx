import { YStack } from 'tamagui';
import { LogOut, RefreshCcw } from '@tamagui/lucide-icons';
import { BlurredButton, DegenFactionCard } from '@/components';
import { DegenArenaLayout } from '@/layouts';
import { ASSET_DETAIL_MOCK } from '@/mocks/assets';
import { SCREENS } from '@/constants';
import { DegenArenaStackScreenProps } from '@/interfaces';

type DegenArenaFactionScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_FACTION
>;

export const DegenArenaFactionScreen = ({}: DegenArenaFactionScreenProps) => {
  return (
    <DegenArenaLayout>
      <YStack flex={1} justifyContent="space-between" p="$6" pt="$4">
        <DegenFactionCard
          avatar={ASSET_DETAIL_MOCK.image.small}
          rank={1}
          factionName="Monad"
          experience={1234567}
        />
        <YStack gap="$4">
          <BlurredButton startIcon={<RefreshCcw size="$5" />}>
            Swap faction
          </BlurredButton>
          <BlurredButton startIcon={<LogOut size="$5" />}>
            Leave faction
          </BlurredButton>
        </YStack>
      </YStack>
    </DegenArenaLayout>
  );
};
