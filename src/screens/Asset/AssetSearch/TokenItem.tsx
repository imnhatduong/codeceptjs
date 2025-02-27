import { XStack, YStack, Image } from 'tamagui';
import { PriceChange, Text } from '@/components';
import { formatCurrency } from '@/utils';

interface TokenItemProps {
  name: string;
  symbol: string;
  thumb: string;
  price: number;
  usd24hChange: number;
  onPress: () => void;
}

export const TokenItem = ({
  name,
  symbol,
  thumb,
  price,
  usd24hChange,
  onPress,
}: TokenItemProps) => {
  return (
    <XStack
      testID={`token-item-${symbol}`}
      alignItems="center"
      justifyContent="space-between"
      gap="$3"
      py="$3.5"
      borderRadius="$xl"
      borderBottomWidth="$px"
      borderBottomColor="$borderPrimary"
      onPress={onPress}>
      <XStack flex={1} gap="$3" alignItems="center">
        <XStack
          w="$7"
          h="$7"
          borderRadius="$full"
          bg="$white60"
          alignItems="center"
          justifyContent="center">
          <Image source={{ uri: thumb }} w="$6" h="$6" borderRadius="$full" />
        </XStack>
        <YStack flex={1}>
          <Text
            size="small"
            weight="medium"
            numberOfLines={1}
            ellipsizeMode="tail">
            {name}
          </Text>
          <Text size="tiny" opacity={0.8}>
            {symbol}
          </Text>
        </YStack>
      </XStack>

      <YStack alignItems="flex-end">
        <Text size="small" weight="medium">
          {formatCurrency(price, 'USD')}
        </Text>
        <PriceChange changePercent={usd24hChange} size="tiny" />
      </YStack>
    </XStack>
  );
};
