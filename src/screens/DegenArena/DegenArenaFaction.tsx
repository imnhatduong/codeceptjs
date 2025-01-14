import { YStack } from 'tamagui';
import { LogOut, RefreshCcw } from '@tamagui/lucide-icons';
import { BlurredButton, DegenFactionCard } from '@/components';
import { DegenArenaLayout } from '@/layouts';
import { ASSET_DETAIL_MOCK } from '@/mocks/assets';
import { SCREENS } from '@/constants';
import { DegenArenaStackScreenProps } from '@/interfaces';
import { DegenArenaHeader } from './DegenArenaHeader';

type DegenArenaFactionScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_FACTION_JOINED
>;

export const DegenArenaFactionScreen = ({
  navigation,
}: DegenArenaFactionScreenProps) => {
  const handleClose = () => {
    navigation.navigate(SCREENS.BOTTOM_TAB);
  };

  return (
    <DegenArenaLayout>
      <DegenArenaHeader title="Faction" onClose={handleClose} />

      <YStack flex={1} justifyContent="space-between" p="$6">
        <DegenFactionCard
          avatar={ASSET_DETAIL_MOCK.image.small}
          rank={1}
          factionName="Monad"
          experience="1,234,567"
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
