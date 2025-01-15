import { YStack } from 'tamagui';
import { BlurredButton, Button, DegenFactionCard, Text } from '@/components';
import { DegenArenaLayout } from '@/layouts';
import { ASSET_DETAIL_MOCK } from '@/mocks/assets';
import { SocialTwitterIcon } from '@/icons';
import { DegenArenaStackScreenProps } from '@/interfaces';
import { SCREENS } from '@/constants';

type DegenArenaFactionJoinedScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_FACTION_JOINED
>;

export const DegenArenaFactionJoinedScreen =
  ({}: DegenArenaFactionJoinedScreenProps) => {
    return (
      <DegenArenaLayout>
        <YStack flex={1} justifyContent="space-between" p="$6" pt="$4">
          <YStack gap="$10">
            <Text textAlign="center" size="extraLarge" weight="bold">
              You’ve joined Monad!
            </Text>
            <DegenFactionCard
              avatar={ASSET_DETAIL_MOCK.image.small}
              rank={1}
              factionName="Monad"
              experience={1234567}
              numberOfDegens={1}
            />
          </YStack>
          <YStack gap="$4">
            <BlurredButton>Maybe later</BlurredButton>
            <Button
              startIcon={<SocialTwitterIcon width="$4" height="$4" />}
              textStyle={{
                color: '$black10',
              }}>
              Share
            </Button>
          </YStack>
        </YStack>
      </DegenArenaLayout>
    );
  };
