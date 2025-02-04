import { XStack, YStack, Image } from 'tamagui';
import { Text } from '../../Text';
import {
  Download,
  Upload,
  ArrowRightLeft,
  ChevronRight,
  X,
} from '@tamagui/lucide-icons';
import { formatQuantity, formatTimeShort, formatAmountValue } from '@/utils';
import { TransactionAsset } from '@/interfaces';
import { colors } from '@/themes/colors';

interface TransactionItemProps {
  type: string;
  date: string;
  status: string;
  hasTopBorder?: boolean;
  sourceAsset: TransactionAsset;
  destinationAsset: TransactionAsset;
  onPress: () => void;
}

export const TransactionItem = ({
  type,
  date,
  status,
  hasTopBorder,
  sourceAsset,
  destinationAsset,
  onPress,
}: TransactionItemProps) => {
  const isFailed = status === 'FAILED';
  const isDeposit = type === 'DEPOSIT';

  const generateTransactionContent = () => {
    switch (type) {
      case 'DEPOSIT':
        return {
          icon: <Download size={16} />,
          rightContent: (
            <XStack gap="$2" alignItems="center">
              <Image
                w="$3.5"
                h="$3.5"
                borderRadius="$full"
                src={destinationAsset.image}
              />
              <Text
                size="tiny"
                opacity={0.8}
                borderBottomWidth="$px"
                borderBottomColor="$borderPrimary"
                borderStyle="dashed">
                +{formatQuantity(destinationAsset.amount)}{' '}
                {destinationAsset.symbol} (
                {formatAmountValue(destinationAsset.usdValue ?? 0, true)})
              </Text>
            </XStack>
          ),
          title: 'Deposit',
        };

      case 'TRANSFER':
        return {
          icon: <Upload size={16} />,
          rightContent: (
            <XStack gap="$2" alignItems="center">
              <Image
                w="$3.5"
                h="$3.5"
                borderRadius="$full"
                src={sourceAsset.image}
              />
              <Text
                size="tiny"
                opacity={0.8}
                borderBottomWidth="$px"
                borderBottomColor="$borderPrimary"
                borderStyle="dashed">
                -{formatQuantity(sourceAsset.amount)} {sourceAsset.symbol} (
                {formatAmountValue(sourceAsset.usdValue ?? 0, true)})
              </Text>
            </XStack>
          ),
          title: 'Withdraw',
        };

      case 'SWAP':
        return {
          icon: <ArrowRightLeft size={16} />,
          rightContent: (
            <YStack gap="$1">
              <XStack gap="$2" alignItems="center">
                <Image
                  w="$3.5"
                  h="$3.5"
                  borderRadius="$full"
                  src={sourceAsset.image}
                />
                <Text
                  size="tiny"
                  opacity={0.8}
                  borderBottomWidth="$px"
                  borderBottomColor="$borderPrimary"
                  borderStyle="dashed">
                  -{formatQuantity(sourceAsset.amount)} {sourceAsset.symbol} (
                  {formatAmountValue(sourceAsset.usdValue ?? 0, true)})
                </Text>
              </XStack>
              <XStack gap="$2" alignItems="center">
                <Image
                  w="$3.5"
                  h="$3.5"
                  borderRadius="$full"
                  src={destinationAsset.image}
                />
                <Text
                  size="tiny"
                  opacity={0.8}
                  borderBottomWidth="$px"
                  borderBottomColor="$borderPrimary"
                  borderStyle="dashed">
                  +{formatQuantity(destinationAsset.amount)}{' '}
                  {destinationAsset.symbol} (
                  {formatAmountValue(destinationAsset.usdValue ?? 0, true)})
                </Text>
              </XStack>
            </YStack>
          ),
          title: 'Swap',
        };

      default:
        return { icon: null, rightContent: null };
    }
  };

  const handlePressItem = () => {
    if (isFailed || isDeposit) return;

    onPress();
  };

  return (
    <XStack
      py="$4"
      pr="$4"
      alignItems="center"
      justifyContent="space-between"
      {...(hasTopBorder && {
        borderTopWidth: '$px',
        borderTopColor: '$borderPrimary',
      })}
      onPress={handlePressItem}>
      <XStack
        gap="$3"
        alignItems="center"
        pl="$4"
        borderLeftWidth="$0.5"
        borderLeftColor={isFailed ? '$red15' : 'transparent'}>
        <XStack
          p="$2"
          borderRadius="$full"
          bg={isFailed ? '$red25' : '$white60'}
          alignItems="center"
          justifyContent="center">
          {isFailed ? (
            <X size={16} color={colors.red15} />
          ) : (
            generateTransactionContent().icon
          )}
        </XStack>
        <YStack gap="$0.5" w={70}>
          <Text size="small" weight="medium">
            {generateTransactionContent().title}
          </Text>
          <Text size="tiny" opacity={0.8}>
            {formatTimeShort(date)}
          </Text>
        </YStack>
      </XStack>

      <XStack flex={1} px="$2" opacity={isFailed ? 0.2 : 1}>
        {generateTransactionContent().rightContent}
      </XStack>

      {!isDeposit && !isFailed && (
        <ChevronRight size={18} color={colors.black30} />
      )}
    </XStack>
  );
};
