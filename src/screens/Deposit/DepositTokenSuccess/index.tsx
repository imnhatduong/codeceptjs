import { XStack } from 'tamagui';

// Components
import { DepositSuccess, Text } from '@/components';
import { TokenEthereumIcon } from '@/icons';
import { MainLayout } from '@/layouts';

// Constants
import { SCREENS } from '@/constants';

//  Interfaces
import { DepositStackScreenProps } from '@/interfaces';

// Store
import { useAuthStore } from '@/stores';

type DepositTokenSuccessScreenProps = DepositStackScreenProps<
  typeof SCREENS.DEPOSIT_TOKEN_SUCCESS
>;

export const DepositTokenSuccessScreen = ({
  route,
}: DepositTokenSuccessScreenProps) => {
  const { token, amount } = route?.params;

  const { setIsOnboarding } = useAuthStore();
  const handleConfirm = () => {
    setIsOnboarding(false);
  };

  return (
    <MainLayout contentContainerStyle={{ paddingHorizontal: '$6' }}>
      <DepositSuccess
        confirmText="Enter Defi App"
        description={
          <XStack
            alignItems="center"
            justifyContent="center"
            flexWrap="wrap"
            padding="$6">
            <Text size="small" opacity={0.8}>
              Your{' '}
            </Text>
            <Text size="small" weight="bold">
              {amount}{' '}
            </Text>
            <TokenEthereumIcon width="$4" height="$4" />
            <Text size="small" weight="bold">
              {' '}
              {token}
            </Text>
            <Text size="small" opacity={0.8} textAlign="center">
              was deposited into your account
            </Text>
          </XStack>
        }
        onConfirm={handleConfirm}
      />
    </MainLayout>
  );
};
