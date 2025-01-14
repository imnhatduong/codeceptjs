import { YStack } from 'tamagui';
import { BlurredButton, Button, DegenFactionCard, Text } from '@/components';
import { DegenArenaLayout } from '@/layouts';
import { ASSET_DETAIL_MOCK } from '@/mocks/assets';
import { SocialTwitterIcon } from '@/icons';

export const DegenArenaFactionJoinedScreen = () => (
  <DegenArenaLayout>
    <YStack flex={1} justifyContent="space-between" p="$6">
      <YStack gap="$10">
        <Text textAlign="center" size="extraLarge" weight="bold">
          You’ve joined Monad!
        </Text>
        <DegenFactionCard
          avatar={ASSET_DETAIL_MOCK.image.small}
          rank={1}
          factionName="Monad"
          experience="1,234,567"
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
