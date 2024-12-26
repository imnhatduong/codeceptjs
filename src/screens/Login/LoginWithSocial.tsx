import { XStack } from 'tamagui';
import { Button } from '@/components';
import { SOCIAL_LOGIN_METHODS } from '@/constants';

export const LoginWithSocial = () => {
  return (
    <XStack gap="$3">
      {SOCIAL_LOGIN_METHODS.map(({ icon, provider }) => (
        <Button key={provider} fit={true} flex={1} variant="outline">
          {icon}
        </Button>
      ))}
    </XStack>
  );
};
