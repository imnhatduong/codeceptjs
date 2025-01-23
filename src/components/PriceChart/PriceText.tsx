import { useState } from 'react';
import { runOnJS, useAnimatedReaction } from 'react-native-reanimated';
import { LineChart } from 'react-native-wagmi-charts';
import { XStack, YStack } from 'tamagui';

import { formatCurrency } from '@/utils';

import { Text } from '../Text';
import { PriceChange } from '../PriceChange';

interface PriceTextProps {
  timeRangeUnit?: string;
  priceChange: number;
  priceChangePercent: number;
}

export const PriceText = ({
  priceChange,
  priceChangePercent,
  timeRangeUnit,
}: PriceTextProps) => {
  const priceChart = LineChart.usePrice();
  const dateTimeChart = LineChart.useDatetime();

  const [price, setPrice] = useState<number>();
  const [timestamp, setTimestamp] = useState<number>();

  const priceTimeRange = timeRangeUnit
    ? `past ${timeRangeUnit}`
    : 'in the last 24h';

  useAnimatedReaction(
    () => priceChart.value.value,
    () => {
      runOnJS(setPrice)(
        priceChart.value.value ? Number(priceChart.value.value) : 0,
      );
    },
  );

  useAnimatedReaction(
    () => dateTimeChart.value.value,
    () => {
      runOnJS(setTimestamp)(
        dateTimeChart.value.value
          ? Number(dateTimeChart.value.value) / 1000 // convert from microseconds to milliseconds
          : undefined,
      );
    },
  );

  return (
    <YStack alignItems="center" gap="$1.5" px="$6">
      <Text weight="bold" size="megaLarge" ta="center">
        {formatCurrency(price ? price : priceChange)}
      </Text>

      {timestamp ? (
        <Text size="small" opacity={0.8}>
          {new Date(timestamp).toLocaleString()}
        </Text>
      ) : (
        <XStack gap="$1" alignItems="center">
          <PriceChange changePercent={priceChangePercent} />
          <Text size="small" opacity={0.8}>
            {priceTimeRange}
          </Text>
        </XStack>
      )}
    </YStack>
  );
};
