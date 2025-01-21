import { XStack, Image } from 'tamagui';

// Components
import { DepositSuccess, Text } from '@/components';
import { MainLayout } from '@/layouts';

// Constants
import { SCREENS } from '@/constants';

//  Interfaces
import { WithdrawStackScreenProps } from '@/interfaces';
import { useWithdrawStore } from '@/stores';

// Utils
import { truncateCode } from '@/utils';

type WithdrawAssetSelectionProps = WithdrawStackScreenProps<
  typeof SCREENS.WITHDRAW_COMPLETE
>;

export const WithdrawComplete = (props: WithdrawAssetSelectionProps) => {
  const { navigation } = props;

  const transaction = useWithdrawStore(state => state.withdrawTransaction);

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
              {transaction?.amount}{' '}
            </Text>
            {transaction?.thumb && (
              <Image src={transaction?.thumb} width="$4" height="$4" />
            )}
            <Text size="small" weight="bold">
              {' '}
              {transaction?.token}
            </Text>
            <Text size="small" opacity={0.8} textAlign="center">
              {' '}
              was withdrawn to{' '}
            </Text>
            <Text size="small" textAlign="center">
              {truncateCode(transaction?.toAddress || '', 4)}
            </Text>
          </XStack>
        }
        onConfirm={handleConfirm}
      />
    </MainLayout>
  );
};
