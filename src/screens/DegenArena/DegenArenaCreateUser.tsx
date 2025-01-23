import { useState } from 'react';
import { YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArenaUsernameInvalidReason } from '@defi-app/sdk';

// Constants
import { SCREENS, USERNAME_RULES } from '@/constants';

// Components
import { DegenArenaLayout } from '@/layouts';
import { Button, InputField, Text } from '@/components';

// Interfaces
import { DegenArenaOnboardingStackScreenProps } from '@/interfaces';

// Apis
import { useCheckUsernameValid, useSetDegenUsername } from '@/apis/points';

// Utils
import { validateUsername } from '@/utils';
import { useDegenArenaAudio } from '@/hooks';

type DegenArenaCreateUserScreenProps = DegenArenaOnboardingStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_CREATE_USER
>;

export const DegenArenaCreateUserScreen = ({
  navigation,
}: DegenArenaCreateUserScreenProps) => {
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState<string>('');
  const [error, setError] = useState('');

  const { isPlaying, togglePlayPause } = useDegenArenaAudio(
    require('@/assets/audios/onboarding-theme.mp3'),
  );

  const handleCreateUserSuccess = () => {
    navigation.navigate(SCREENS.DEGEN_ARENA_REFERRAL_CODE);
  };

  const {
    mutateAsync: checkUsernameValid,
    isPending: isLoadingCheckUsernameValid,
  } = useCheckUsernameValid();
  const {
    mutateAsync: setDegenUsername,
    isPending: isLoadingSetDegenUsername,
  } = useSetDegenUsername({
    onSuccess: handleCreateUserSuccess,
  });

  const handleCreateUser = async () => {
    const res = await checkUsernameValid(username);

    if (res.valid) {
      return await setDegenUsername(username);
    }

    if (res.invalidReason === ArenaUsernameInvalidReason.USERNAME_PROFANITY) {
      return setError('Username contains profanity');
    }

    return setError('Username taken');
  };

  const handleChangeText = (text: string) => {
    setUsername(text);

    const validationError = validateUsername(text);
    setError(validationError || '');
  };

  return (
    <DegenArenaLayout isPlaying={isPlaying} onTogglePlayPause={togglePlayPause}>
      <YStack
        pt="$4"
        pb={insets.bottom + 24}
        px="$6"
        w="$full"
        flex={1}
        justifyContent="space-between">
        <YStack gap="$4">
          <Text weight="bold" size="extraLarge">
            Create your username
          </Text>
          <InputField
            size="small"
            autoCapitalize="none"
            placeholder="Enter a username..."
            frameProps={{
              borderColor: '$white70',
              bg: '$white70',
            }}
            onChangeText={handleChangeText}
          />
          {error && (
            <Text variant="error" size="small">
              {error}
            </Text>
          )}
          {USERNAME_RULES.map(rule => (
            <Text key={rule} opacity={0.8} size="small">
              • {rule}
            </Text>
          ))}
        </YStack>

        <Button
          disabled={!username}
          isLoading={isLoadingSetDegenUsername || isLoadingCheckUsernameValid}
          onPress={handleCreateUser}>
          Create username
        </Button>
      </YStack>
    </DegenArenaLayout>
  );
};
