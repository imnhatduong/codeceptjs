import { Image, XStack, YStack } from 'tamagui';
import { MainLayout } from '@/layouts';
import { DepositConnectWallet, Text } from '@/components';
import { SCREENS } from '@/constants';
import { DepositStackScreenProps } from '@/interfaces';
import { ASSET_DETAIL_MOCK } from '@/mocks/assets';

type DepositTokenConnectWalletProps = DepositStackScreenProps<
  typeof SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT
>;

export const DepositTokenConnectWalletScreen = ({
  navigation,
  route: {
    params: { apiSymbol },
  },
}: DepositTokenConnectWalletProps) => {
  // TODO: integrate to get asset detail
  const asset = ASSET_DETAIL_MOCK;

  const handleConnectWallet = () => {
    navigation.navigate(SCREENS.DEPOSIT_TOKEN_TRANSFER, { apiSymbol });
  };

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

        <DepositConnectWallet
          asset={asset}
          onConnectWallet={handleConnectWallet}
        />
      </YStack>
    </MainLayout>
  );
};
