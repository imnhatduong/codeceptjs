import { YStack } from 'tamagui';

// Components
import { MainLayout } from '@/layouts';
import { DegenArenaDashboardBanner } from './DegenArenaDashboardBanner';
import { DegenArenaUserInfo } from './DegenArenaUserInfo';
import { DegenArenaLeaderboard } from './DegenArenaLeaderboard';

export const DegenArenaDashboardScreen = () => {
  return (
    <MainLayout
      contentContainerStyle={{
        mt: 90,
        px: '$6',
        gap: '$8',
      }}>
      <YStack
        width="$full"
        borderRadius="$5"
        backgroundColor="$white70"
        shadowColor="black"
        shadowOffset={{ width: 0, height: 3 }}
        shadowOpacity={0.5}
        shadowRadius={1}>
        <DegenArenaDashboardBanner />
        <DegenArenaUserInfo />
      </YStack>

      <DegenArenaLeaderboard />
    </MainLayout>
  );
};
