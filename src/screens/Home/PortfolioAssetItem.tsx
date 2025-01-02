import { XStack, YStack, Image } from 'tamagui';
import { ChevronRightIcon } from '@/icons';
import { Text, PriceChange } from '@/components';
import { PortfolioAsset } from '@/interfaces';
import { formatCurrency, formatQuantity } from '@/utils';

interface PortfolioAssetItemProps extends PortfolioAsset {
  onPress: () => void;
}

export const PortfolioAssetItem = ({
  name,
  thumb,
  symbol,
  usd_24h_change,
  price,
  amount,
  usd_amount,
  onPress,
}: PortfolioAssetItemProps) => {
  return (
    <XStack
      borderTopWidth="$px"
      borderTopColor="$borderPrimary"
      p="$4"
      alignItems="center"
      gap="$3"
      onPress={onPress}>
      <Image src={thumb} width="$7" height="$7" />
      <XStack flex={1} justifyContent="space-between">
        <YStack gap="$0.5">
          <XStack gap="$1" alignItems="center">
            <Text size="small" weight="medium">
              {name}
            </Text>
            <PriceChange changePercent={usd_24h_change} />
          </XStack>

          <XStack gap="$1" alignItems="center">
            <Text size="tiny" opacity={0.8}>
              {symbol}
            </Text>
            <XStack h="$3" w="$px" bg="$green90" />
            <Text size="tiny" opacity={0.8}>
              {formatCurrency(price, 'USD')}
            </Text>
          </XStack>
        </YStack>

        <YStack gap="$0.5" alignItems="flex-end">
          <Text size="small" weight="medium">
            {formatQuantity(amount)}
          </Text>
          <Text size="tiny" opacity={0.5}>
            {formatCurrency(usd_amount, 'USD')}
          </Text>
        </YStack>
      </XStack>

      <ChevronRightIcon />
    </XStack>
  );
};
