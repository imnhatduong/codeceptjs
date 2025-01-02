import { Fragment } from 'react';
import { Stop } from 'react-native-svg';
import { LineChart, TLineChartDataProp } from 'react-native-wagmi-charts';
import { XStack, YStack } from 'tamagui';
import { Text } from '../Text';
import { TIME_RANGE } from '@/constants';
import { colors } from '@/themes/colors';

interface PriceChartProps {
  data: TLineChartDataProp;
  color?: string;
  timeRange: { label: string; unit: string };
  onSetTimeRange: (time: { label: string; unit: string }) => void;
}

export const PriceChart = ({
  data,
  color = colors.orange10,
  timeRange,
  onSetTimeRange,
}: PriceChartProps) => {
  return (
    <YStack pos="relative" alignItems="center">
      <LineChart.Provider data={data}>
        <LineChart height={230}>
          <LineChart.Path color={color}>
            <LineChart.Gradient>
              <Stop stopColor={color} stopOpacity={0.15} />
              <Stop offset="50%" stopColor={color} stopOpacity={0.08} />
              <Stop offset="80%" stopColor={color} stopOpacity={0.04} />
            </LineChart.Gradient>
          </LineChart.Path>
        </LineChart>
      </LineChart.Provider>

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
    </YStack>
  );
};
