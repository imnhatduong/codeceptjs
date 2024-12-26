import { MainLayout } from '@/layouts';

import { YStack, Image } from 'tamagui';
import { Button, Text } from '@/components';
import { MFAIcon } from '@/icons';

export const SetupMFAScreen = () => {
  const handleRemindMeLater = () => {
    // TODO: Implement remind me later
  };

  const handleOpenMFASetup = () => {
    // TODO: Implement MFA setup
  };

  return (
    <MainLayout>
      <YStack flex={1} flexBasis={0} justifyContent="space-between">
        <YStack gap="$2">
          <Text size="extraLarge" weight="bold">
            Set up multi-factor authentication
          </Text>
          <Text size="small" opacity={0.8}>
            Add additional security to keep your funds safe.
          </Text>
          <YStack
            alignItems="center"
            justifyContent="center"
            width="$full"
            py="$8"
            br="$4"
            bw="$px"
            borderColor="$green70"
            bg="$green80"
            mt="$4">
            <Image
              source={require('@/assets/images/bg-grid.png')}
              position="absolute"
            />
            <MFAIcon />
          </YStack>
        </YStack>
        <YStack gap="$2">
          <Button variant="ghost" onPress={handleRemindMeLater}>
            Remind me later
          </Button>
          <YStack width="$full" flexShrink={0}>
            <Button onPress={handleOpenMFASetup}>Set up now</Button>
          </YStack>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
