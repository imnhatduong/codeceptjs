import { XStack, YStack, Image } from 'tamagui';
import { Text } from '@/components';
import { formatCurrency, formatPercent, formatQuantity } from '@/utils';
import { ChevronRight } from '@tamagui/lucide-icons';
import { colors } from '@/themes/colors';

interface PortfolioAssetItemProps {
  isShowMarketValue: boolean;
  name: string;
  thumb: string;
  symbol: string;
  usd24hChange: number;
  price: number;
  amount: string;
  usdAmount: number;
  onPress: () => void;
}

export const PortfolioAssetItem = ({
  isShowMarketValue,
  name,
  thumb,
  symbol,
  usd24hChange,
  price,
  amount,
  usdAmount,
  onPress,
}: PortfolioAssetItemProps) => {
  const isNegativeChange = usd24hChange < 0;
  const priceMarketChange = price - price / (1 + usd24hChange);

  return (
    <XStack
      borderTopWidth="$px"
      borderTopColor="$borderPrimary"
      p="$4"
      alignItems="center"
      gap="$3"
      onPress={onPress}>
      <Image src={thumb} width="$7" height="$7" br="$full" />
      <XStack flex={1} gap="$1" justifyContent="space-between">
        <YStack flex={1} gap="$0.5">
          <Text size="small" weight="medium">
            {name}
          </Text>

          <Text size="tiny" opacity={0.8}>
            {isShowMarketValue ? symbol : formatQuantity(amount)}
          </Text>
        </YStack>

        <YStack flex={1} gap="$0.5" alignItems="flex-end">
          <Text size="small" weight="medium">
            {formatCurrency(isShowMarketValue ? price : usdAmount)}
          </Text>

          <Text
            size="tiny"
            textAlign="right"
            variant={isNegativeChange ? 'error' : 'success'}>
            {isNegativeChange ? '-' : '+'}
            {formatCurrency(
              Math.abs(
                isShowMarketValue
                  ? priceMarketChange
                  : priceMarketChange * Number(amount),
              ),
            )}{' '}
            ({formatPercent(Math.abs(usd24hChange))})
          </Text>
        </YStack>
      </XStack>

      <ChevronRight size={18} color={colors.black30} />
    </XStack>
  );
};
