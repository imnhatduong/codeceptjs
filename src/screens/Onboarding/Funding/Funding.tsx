import { YStack } from 'tamagui';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DepositStackScreenProps } from '@/interfaces';

// Components
import { MainLayout } from '@/layouts';
import { Text } from '@/components';
import { FundingMethod } from '@/components/FundingMethod/FundingMethod';

type Props = DepositStackScreenProps<typeof SCREENS.FUNDING>;

export const FundingScreen = ({ navigation }: Props) => {
  const handleNavigate = () => {
    navigation.navigate(SCREENS.DEPOSIT_TOKEN_SELECTION);
  };

  return (
    <MainLayout>
      <YStack
        flex={1}
        flexBasis={0}
        justifyContent="space-between"
        w="$full"
        px="$6">
        <YStack gap="$2" w={'$full'}>
          <Text size="extraLarge" weight="bold">
            Fund your account
          </Text>
          <Text size="small" opacity={0.8}>
            Select a funding method to get started.
          </Text>
          <YStack gap="$4" mt="$6">
            <FundingMethod
              name="Crypto"
              description="Transfer tokens to your secure, smart account."
              image={require('@/assets/images/crypto.png')}
              onPress={handleNavigate}
            />
          </YStack>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
