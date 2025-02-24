import { SocialProvider } from '@dynamic-labs/client';

// Constants
import { SOCIAL_LOGIN_METHODS_BASE } from '@/constants';

// Components
import { XStack } from 'tamagui';
import { Button } from '@/components';

// Utils
import { isAndroid } from '@/utils';

type Props = {
  onLogin: (provider: SocialProvider) => void;
};

export const LoginWithSocial = ({ onLogin }: Props) => {
  const SOCIAL_LOGIN_METHODS: {
    icon: JSX.Element;
    provider: SocialProvider;
    isDisabled?: boolean;
  }[] = isAndroid
    ? SOCIAL_LOGIN_METHODS_BASE.filter(({ provider }) => provider !== 'apple')
    : SOCIAL_LOGIN_METHODS_BASE.filter(
        ({ provider }) => provider !== 'facebook',
      );

  return (
    <XStack gap="$3">
      {SOCIAL_LOGIN_METHODS.map(({ icon, provider, isDisabled }) => {
        return (
          <Button
            testID={`login-with-${provider}`}
            key={provider}
            fit={true}
            flex={1}
            variant="outline"
            onPress={() => {
              if (isDisabled) return;

              onLogin(provider);
            }}>
            {icon}
          </Button>
        );
      })}
    </XStack>
  );
};
