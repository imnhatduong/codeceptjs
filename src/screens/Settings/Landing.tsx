import { useAuth } from '@/hooks';

import { Button, Text } from '@/components';
import { MainLayout } from '@/layouts';
import { YStack } from 'tamagui';

export const SettingsScreen = () => {
  const { onLogout } = useAuth();

  return (
    <MainLayout contentContainerStyle={{ paddingBottom: 24 }}>
      <YStack justifyContent="space-between" flex={1} w="$full" px="$6">
        <Text>Security</Text>
        <YStack>
          <Button onPress={onLogout} variant="secondary">
            Sign out
          </Button>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
