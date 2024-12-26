import { Button } from '@/components';
import { DEFAULT_EXTERNAL_WALLETS } from '@/constants';
import { YStack } from 'tamagui';

export const LoginWithExternalWallets = () => {
  return (
    <YStack gap="$4">
      {DEFAULT_EXTERNAL_WALLETS.map(({ label, icon }) => (
        <Button
          key={label}
          variant="outline"
          startIcon={
            <YStack borderRadius="$full" overflow="hidden">
              {icon}
            </YStack>
          }
          justifyContent="flex-start"
          paddingHorizontal="$4"
          gap="$4">
          {label}
        </Button>
      ))}
    </YStack>
  );
};
