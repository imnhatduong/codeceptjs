import { ReactNode } from 'react';
import { XStack, YStack } from 'tamagui';
import { Text } from '../Text';
import { formatValue } from '@/utils';

export const SwapFeeInfoItem = ({
  label,
  value,
  inputAmount,
  valueIcon,
  valueColor,
  secondLine,
}: {
  label: ReactNode;
  value: string | number | [number, number];
  inputAmount?: number;
  valueIcon?: ReactNode;
  valueColor?: string;
  secondLine?: ReactNode;
}) => {
  return (
    <YStack gap="$0.5">
      <XStack w="$full" justifyContent="space-between">
        {typeof label === 'string' ? (
          <Text size="small" weight="medium">
            {label}
          </Text>
        ) : (
          label
        )}

        <XStack gap="$1" alignItems="center">
          {valueIcon}

          <Text
            size="small"
            {...(valueColor && { color: valueColor })}
            {...(typeof value === 'number' &&
              inputAmount &&
              value / inputAmount > 0.05 && { color: '$orange20' })}>
            {formatValue(value)}
          </Text>
        </XStack>
      </XStack>
      {secondLine}
    </YStack>
  );
};
