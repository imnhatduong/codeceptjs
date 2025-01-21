import { XStack, YStack, YStackProps, styled } from 'tamagui';
import { Image } from 'expo-image';

import { SwapInfoItem } from './SwapInfoItem';
import { Text } from '../Text';
import { Quote } from '@defi-app/sdk';
import { getRouteFees } from '@/utils/swap';

interface SwapInfoProps {
  quote: Quote;
  destinationAssetSymbol: string;
  containerStyle?: YStackProps;
}

const ProviderImage = styled(Image, {
  name: 'ProviderImage',

  width: 16,
  height: 16,
  objectFit: 'cover',
  borderRadius: 8,
});

export const SwapInfo = ({
  quote,
  destinationAssetSymbol,
  containerStyle,
}: SwapInfoProps) => {
  const { textRange } = getRouteFees(quote);
  const {
    providers,
    destinationAmountAfterFeeUsd,
    destinationAmountMinAfterFee,
    totalExecutionDuration,
  } = quote;

  const providerList = providers.filter(it => !!it);

  const getProviderNames = (): string => {
    if (!providerList.length) {
      return 'No providers available';
    }

    if (providerList.length === 1) {
      return providerList[0].provider.name;
    }

    return `${providerList[0].provider.name}, +${providerList.length - 1} more`;
  };

  return (
    <YStack
      mt="$20"
      br="$4"
      overflow="hidden"
      bw={1}
      borderColor="$white60"
      {...containerStyle}>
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
        <SwapInfoItem
          title="Estimated cost"
          value={`${textRange}`}
          bbw={1}
          hasUnderline
        />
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
              {providerList.map((item, index) => (
                <ProviderImage
                  key={index}
                  source={item.provider.logoURI}
                  ml={index === 0 ? 0 : -5}
                />
              ))}

              <Text
                size="small"
                weight="medium"
                opacity={0.8}
                textDecorationLine="underline"
                textDecorationStyle="dotted"
                ml="$1">
                {getProviderNames()}
              </Text>
            </XStack>
          }
        />
      </XStack>
    </YStack>
  );
};
