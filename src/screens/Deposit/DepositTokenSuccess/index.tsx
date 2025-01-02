import { XStack } from 'tamagui';
import { DepositSuccess, Text } from '@/components';
import { SCREENS } from '@/constants';
import { TokenEthereumIcon } from '@/icons';
import { DepositStackScreenProps } from '@/interfaces';
import { MainLayout } from '@/layouts';
import { useAuthStore } from '@/stores';

type DepositTokenSuccessScreenProps = DepositStackScreenProps<
  typeof SCREENS.DEPOSIT_TOKEN_SUCCESS
>;

export const DepositTokenSuccessScreen =
  ({}: DepositTokenSuccessScreenProps) => {
    const { setIsOnboarding } = useAuthStore();
    const handleConfirm = () => {
      setIsOnboarding(false);
    };

    return (
      <MainLayout>
        <DepositSuccess
          confirmText="Enter Defi App"
          description={
            <XStack gap="$1" alignItems="center">
              <Text size="small" opacity={0.8}>
                Your{' '}
              </Text>
              <Text size="small" weight="bold">
                2.0
              </Text>
              <TokenEthereumIcon width="$4" height="$4" />
              <Text size="small" weight="bold">
                ETH
              </Text>
              <Text size="small" opacity={0.8}>
                was deposited into your account
              </Text>
            </XStack>
          }
          onConfirm={handleConfirm}
        />
      </MainLayout>
    );
  };
