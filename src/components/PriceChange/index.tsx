import { Text } from '../Text';
import { ArrowUpRightIcon, ArrowDownRightIcon } from '@/icons';
import { formatPercent } from '@/utils';
import { GetProps, XStack } from 'tamagui';

interface PriceChangeProps extends GetProps<typeof Text> {
  changePercent: number;
}

export const PriceChange = ({ changePercent, ...props }: PriceChangeProps) => {
  const isNegative = changePercent < 0;

  return (
    <XStack gap="$1" alignItems="center">
      {isNegative ? (
        <ArrowDownRightIcon width="$3.5" height="$3.5" />
      ) : (
        <ArrowUpRightIcon width="$3.5" height="$3.5" />
      )}

      <Text size="small" color={isNegative ? '$red10' : '$green10'} {...props}>
        {formatPercent(changePercent)}
      </Text>
    </XStack>
  );
};
