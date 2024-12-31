import { SocialProvider } from '@dynamic-labs/client';

// Constants
import { SOCIAL_LOGIN_METHODS } from '@/constants';

// Components
import { XStack } from 'tamagui';
import { Button } from '@/components';

type Props = {
  onLogin: (provider: SocialProvider) => void;
};

export const LoginWithSocial = ({ onLogin }: Props) => (
  <XStack gap="$3">
    {SOCIAL_LOGIN_METHODS.map(({ icon, provider }) => {
      return (
        <Button
          key={provider}
          fit={true}
          flex={1}
          variant="outline"
          onPress={() => onLogin(provider)}>
          {icon}
        </Button>
      );
    })}
  </XStack>
);
