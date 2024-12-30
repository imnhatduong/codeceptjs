import { MainLayout } from '@/layouts';
import { Text } from '@/components';
import { SCREENS } from '@/constants';
import { AppStackScreenProps } from '@/interfaces';

type DepositTokenTransferProps = AppStackScreenProps<
  typeof SCREENS.DEPOSIT_TOKEN_TRANSFER
>;

// TODO: implement DepositTokenTransferScreen
export const DepositTokenTransferScreen = ({
  route: {
    params: { apiSymbol },
  },
}: DepositTokenTransferProps) => {
  return (
    <MainLayout>
      <Text>Deposit your {apiSymbol}</Text>
    </MainLayout>
  );
};
