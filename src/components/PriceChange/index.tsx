import { Text } from '../Text';
import { ArrowDownRight, ArrowUpRight } from '@tamagui/lucide-icons';
import { formatPercent } from '@/utils';
import { GetProps, XStack } from 'tamagui';
import { colors } from '@/themes/colors';

interface PriceChangeProps extends GetProps<typeof Text> {
  changePercent: number;
}

export const PriceChange = ({ changePercent, ...props }: PriceChangeProps) => {
  const isNegative = changePercent < 0;

  return (
    <XStack gap="$1" alignItems="center">
      {isNegative ? (
        <ArrowDownRight size={14} color={colors.red10} />
      ) : (
        <ArrowUpRight size={14} color={colors.green10} />
      )}

      <Text size="small" color={isNegative ? '$red10' : '$green10'} {...props}>
        {formatPercent(changePercent)}
      </Text>
    </XStack>
  );
};
