import { XStack } from 'tamagui';

// Components
import { DepositSuccess, Text } from '@/components';
import { TokenEthereumIcon } from '@/icons';
import { MainLayout } from '@/layouts';

// Constants
import { SCREENS } from '@/constants';

//  Interfaces
import { WithdrawStackScreenProps } from '@/interfaces';

type WithdrawAssetSelectionProps = WithdrawStackScreenProps<
  typeof SCREENS.WITHDRAW_COMPLETE
>;

export const WithdrawComplete = (props: WithdrawAssetSelectionProps) => {
  const {
    navigation,
    route: { params },
  } = props;
  const { token, amount } = params;

  const handleConfirm = () => {
    navigation.navigate(SCREENS.BOTTOM_TAB, {
      screen: SCREENS.HOME,
    });
  };

  return (
    <MainLayout contentContainerStyle={{ paddingHorizontal: '$6' }}>
      <DepositSuccess
        title="Withdraw successful"
        confirmText="Back to portfolio"
        showIconConfirm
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
              {' '}
              was withdrawn to
            </Text>
          </XStack>
        }
        onConfirm={handleConfirm}
      />
    </MainLayout>
  );
};
