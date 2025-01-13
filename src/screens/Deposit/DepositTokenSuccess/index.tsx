import { XStack, Image } from 'tamagui';
import { useShallow } from 'zustand/react/shallow';

// Components
import { DepositSuccess, Text } from '@/components';
import { MainLayout } from '@/layouts';

// Constants
import { SCREENS } from '@/constants';

//  Interfaces
import { DepositStackScreenProps } from '@/interfaces';

// Store
import { useAuthStore } from '@/stores';
import { formatQuantity } from '@/utils';

type DepositTokenSuccessScreenProps = DepositStackScreenProps<
  typeof SCREENS.DEPOSIT_TOKEN_SUCCESS
>;

export const DepositTokenSuccessScreen = ({
  navigation,
  route,
}: DepositTokenSuccessScreenProps) => {
  const { token, amount, thumb } = route?.params;

  const [isOnboarding, setIsOnboarding] = useAuthStore(
    useShallow(state => [state.isOnboarding, state.setIsOnboarding]),
  );

  const handleConfirm = () => {
    setIsOnboarding(false);
    navigation.navigate(SCREENS.ROOT_STACK, {
      screen: SCREENS.DASHBOARD_STACK,
      params: {
        screen: SCREENS.BOTTOM_TAB,
      },
    });
  };

  return (
    <MainLayout contentContainerStyle={{ paddingHorizontal: '$6' }}>
      <DepositSuccess
        confirmText={isOnboarding ? 'Enter Defi App' : 'Back to Portfolio'}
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
              {formatQuantity(amount)}{' '}
            </Text>
            {thumb && <Image src={thumb} width="$4" height="$4" />}
            <Text size="small" weight="bold">
              {' '}
              {token}
            </Text>
            <Text size="small" opacity={0.8} textAlign="center">
              was deposited into your account
            </Text>
          </XStack>
        }
        showIconConfirm={!isOnboarding}
        onConfirm={handleConfirm}
      />
    </MainLayout>
  );
};
