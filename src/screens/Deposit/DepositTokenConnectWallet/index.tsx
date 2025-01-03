import { Image, XStack, YStack } from 'tamagui';
import { MainLayout } from '@/layouts';
import { Text } from '@/components';
import { ASSET_DETAIL_MOCK } from '@/mocks/assets';
import { DepositQR } from '@/components/DepositConnectWallet/DepositQR';

export const DepositTokenConnectWalletScreen = () => {
  // TODO: integrate to get asset detail
  const asset = ASSET_DETAIL_MOCK;

  return (
    <MainLayout>
      <YStack w="$full" flex={1} flexBasis={0} px="$6" gap="$4">
        <YStack gap="$2">
          <XStack alignItems="center" gap="$1">
            <Text size="extraLarge" weight="bold">
              Deposit your
            </Text>
            <Image src={asset.image.small} w="$5" h="$5" />
            <Text size="extraLarge" weight="bold">
              {asset.symbol.toUpperCase()}
            </Text>
          </XStack>
          <Text size="small" opacity={0.8}>
            Connect your wallet or use a QR code/wallet address to deposit{' '}
            {asset.symbol.toUpperCase()}
          </Text>
        </YStack>

        <DepositQR addresses={asset.addresses} selectedToken={asset.symbol} />
      </YStack>
    </MainLayout>
  );
};
