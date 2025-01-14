import { XStack, YStack } from 'tamagui';
import { SwapInfoItem } from './SwapInfoItem';
import { Text } from '../Text';
import { ApiQuote } from '@defi-app/sdk';
import { getRouteFees } from '@/utils/swap';

interface SwapInfoProps {
  swapDetail: ApiQuote;
  destinationAssetSymbol: string;
}

export const SwapInfo = ({
  swapDetail,
  destinationAssetSymbol,
}: SwapInfoProps) => {
  const { textRange } = getRouteFees(swapDetail);
  const {
    providers,
    destinationAmountAfterFeeUsd,
    destinationAmountMinAfterFee,
    totalExecutionDuration,
  } = swapDetail;

  const getProviderNames = (): string => {
    if (!providers.length) {
      return 'No providers available';
    }

    if (providers.length === 1) {
      return providers[0].name;
    }

    return `${providers[0].name}, +${providers.length - 1} more`;
  };

  return (
    <YStack mt="$20" br="$4" overflow="hidden" bw={1} borderColor="$white60">
      <XStack w="$full" borderColor="$white60">
        <SwapInfoItem
          title="Min. received"
          brw={1}
          bbw={1}
          value={
            <>
              {Number(destinationAmountMinAfterFee).toFixed(6)}
              &nbsp;
              {destinationAssetSymbol}
              <Text size="small" opacity={0.7}>
                {`($${destinationAmountAfterFeeUsd.toFixed(2)})`}
              </Text>
            </>
          }
        />
        <SwapInfoItem title="Estimated cost" value={`${textRange}`} bbw={1} />
      </XStack>
      <XStack w="$full">
        <SwapInfoItem
          title="Estimated time"
          value={`${totalExecutionDuration}s`}
          brw={1}
        />
        <SwapInfoItem
          title="Providers"
          value={
            <XStack alignItems="center">
              <Text
                textTransform="capitalize"
                size="small"
                weight="medium"
                opacity={0.8}>
                {getProviderNames()}
              </Text>
            </XStack>
          }
        />
      </XStack>
    </YStack>
  );
};
