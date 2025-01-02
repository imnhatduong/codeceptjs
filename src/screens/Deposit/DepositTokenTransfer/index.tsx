import { XStack, YStack, Image } from 'tamagui';
import { DepositTransfer, Text } from '@/components';
import { SCREENS } from '@/constants';
import { DepositStackScreenProps } from '@/interfaces';
import { MainLayout } from '@/layouts';
import { ASSET_DETAIL_MOCK } from '@/mocks/assets';

type DepositTokenTransferScreenProps = DepositStackScreenProps<
  typeof SCREENS.DEPOSIT_TOKEN_TRANSFER
>;

export const DepositTokenTransferScreen = ({
  navigation,
}: DepositTokenTransferScreenProps) => {
  // TODO: integrate to get asset detail
  const asset = ASSET_DETAIL_MOCK;

  const handleUnlink = () => {
    navigation.goBack();
  };

  const handleSubmit = () => {
    navigation.navigate(SCREENS.DEPOSIT_TOKEN_SUCCESS);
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
            Choose the network and amount of {asset.symbol.toUpperCase()}{' '}
            you&#39;d like to deposit.
          </Text>
        </YStack>

        <DepositTransfer onUnlink={handleUnlink} onSubmit={handleSubmit} />
      </YStack>
    </MainLayout>
  );
};
