import { XStack, YStack } from 'tamagui';
import { ConnectWallet } from './ConnectWallet';
import { Text } from '../Text';
import { DepositQR } from './DepositQR';
import { AssetDetail } from '@/interfaces';

interface DepositConnectWalletProps {
  asset: AssetDetail;
  onConnectWallet: () => void;
}

export const DepositConnectWallet = ({
  asset,
  onConnectWallet,
}: DepositConnectWalletProps) => {
  return (
    <YStack gap="$6">
      <ConnectWallet onConnectWallet={onConnectWallet} />

      <XStack alignItems="center" gap="$6">
        <YStack flex={1} height={1} backgroundColor="$borderPrimary" />
        <Text weight="medium" size="small" variant="secondary">
          OR
        </Text>
        <YStack flex={1} height={1} backgroundColor="$borderPrimary" />
      </XStack>

      <DepositQR
        addresses={asset.addresses}
        selectedToken={asset.symbol}
        depositAddresses={[]}
        defaultChainId={null}
      />
    </YStack>
  );
};
