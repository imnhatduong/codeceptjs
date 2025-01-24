import { Fragment } from 'react';
import { Stop } from 'react-native-svg';
import { LineChart, TLineChartDataProp } from 'react-native-wagmi-charts';
import { XStack, YStack } from 'tamagui';

import { TIME_RANGE } from '@/constants';
import { colors } from '@/themes/colors';

import { Text } from '../Text';
import { PriceText } from './PriceText';

interface PriceChartProps {
  color?: string;
  timeRange?: { label: string; unit: string };
  onSetTimeRange?: (time: { label: string; unit: string }) => void;
  priceChangePercent: number;
  priceChange: number;
  data: TLineChartDataProp;
}

export const PriceChart = ({
  data,
  priceChange,
  priceChangePercent,
  color = colors.orange10,
  timeRange,
  onSetTimeRange,
}: PriceChartProps) => {
  const generateEmptyData = () => {
    // Generate synthetic data for the last 24 hours with placeholder values
    const now = Date.now();
    const oneHour = 60 * 60 * 1000; // in microseconds

    return Array.from({ length: 24 }, (_, i) => ({
      timestamp: (now - (23 - i) * oneHour) * 1000,
      value: 0,
    }));
  };

  const lineChartData = data.length ? data : generateEmptyData();

  return (
    <YStack pos="relative" alignItems="center">
      <LineChart.Provider data={lineChartData}>
        <PriceText
          priceChange={priceChange}
          priceChangePercent={priceChangePercent}
          timeRangeUnit={timeRange?.unit}
        />

        <LineChart height={230}>
          <LineChart.Path color={color}>
            <LineChart.Gradient>
              <Stop stopColor={color} stopOpacity={0.25} />
              <Stop offset="30%" stopColor={color} stopOpacity={0.15} />
              <Stop offset="40%" stopColor={color} stopOpacity={0.08} />
              <Stop offset="50%" stopColor={color} stopOpacity={0.04} />
              <Stop offset="60%" stopColor={color} stopOpacity={0.0} />
              <Stop offset="80%" stopColor={colors.primary} stopOpacity={0.1} />
              <Stop offset="85%" stopColor={colors.primary} stopOpacity={0.4} />
              <Stop offset="90%" stopColor={colors.primary} stopOpacity={0.6} />
              <Stop offset="95%" stopColor={colors.primary} stopOpacity={0.8} />
              <Stop offset="100%" stopColor={colors.primary} stopOpacity={1} />
            </LineChart.Gradient>
          </LineChart.Path>
          <LineChart.CursorCrosshair color={color} />
          <LineChart.CursorLine color={color} />
        </LineChart>
      </LineChart.Provider>

      {timeRange && onSetTimeRange && (
        <XStack px="$6" pos="absolute" bottom="$4.5">
          <XStack
            w="$full"
            bg="$green80"
            borderWidth="$px"
            borderColor="$borderPrimary"
            borderRadius="$xl"
            alignItems="center"
            justifyContent="space-between"
            gap="$1"
            p="$1">
            {TIME_RANGE.map((time, index) => (
              <Fragment key={time.label}>
                {!!index && <XStack h="$3.5" w="$px" bg="$green90" />}
                <Text
                  flex={1}
                  textAlign="center"
                  weight="medium"
                  size="small"
                  borderRadius="$md"
                  py="$1"
                  {...(time.unit === timeRange.unit && {
                    bg: '$white60',
                  })}
                  onPress={() => onSetTimeRange(time)}>
                  {time.label}
                </Text>
              </Fragment>
            ))}
          </XStack>
        </XStack>
      )}
    </YStack>
  );
};
