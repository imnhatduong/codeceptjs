import { XStack, YStack, YStackProps, styled } from 'tamagui';
import { Image } from 'expo-image';

import { SwapInfoItem } from './SwapInfoItem';
import { Text } from '../Text';
import { Quote } from '@defi-app/sdk';
import { formatQuantity } from '@/utils';
import { getRouteFees, getRouteProviders } from '@/utils/swap';
import { useState } from 'react';
import { Sheet } from '../Sheet';
import { SwapFeeInfo } from './SwapFeeInfo';

interface SwapInfoProps {
  quote: Quote;
  destinationAsset: string;
  containerStyle?: YStackProps;
}

const ProviderImage = styled(Image, {
  name: 'ProviderImage',

  width: 16,
  height: 16,
  objectFit: 'cover',
  borderRadius: 8,
});

const Asset = styled(Image, {
  name: 'Asset',
  width: 14,
  height: 14,
  borderRadius: 7,
});

export const SwapInfo = ({
  quote,
  destinationAsset,
  containerStyle,
}: SwapInfoProps) => {
  const [isOpenFeeDetail, setIsOpenFeeDetail] = useState(false);
  const [isOpenProvidersDetail, setIsOpenProvidersDetail] = useState(false);
  const { textRange } = getRouteFees(quote);
  const {
    destinationAmountAfterFeeUsd,
    destinationAmountMinAfterFee,
    totalExecutionDuration,
  } = quote;
  const { uniqueProviders, providersText } = getRouteProviders(quote, 1);

  const providerList = uniqueProviders.filter(it => !!it);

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
            <XStack alignItems="center" gap="$0.5">
              <Text size="small" opacity={0.8}>
                {formatQuantity(destinationAmountMinAfterFee)}
              </Text>
              <Asset source={destinationAsset} />
              <Text size="small" opacity={0.5}>
                {`($${destinationAmountAfterFeeUsd.toFixed(2)})`}
              </Text>
            </XStack>
          }
        />
        <SwapInfoItem
          title="Estimated cost"
          value={`${textRange}`}
          bbw={1}
          hasUnderline
          onPress={() => setIsOpenFeeDetail(true)}
        />
      </XStack>
      <XStack w="$full" f={1}>
        <SwapInfoItem
          title="Estimated time"
          value={`${totalExecutionDuration}s`}
          brw={1}
        />
        <SwapInfoItem
          title="Providers"
          value={
            <XStack ai="center" width="$full" pr="$2">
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
                textDecorationLine={providersText ? 'underline' : 'none'}
                textDecorationStyle="dotted"
                ml="$1">
                {providersText || 'No providers'}
              </Text>
            </XStack>
          }
          onPress={() => setIsOpenProvidersDetail(true)}
        />
      </XStack>
      {isOpenFeeDetail && (
        <Sheet
          snapPoints={[40]}
          hasHandle
          isOpen={isOpenFeeDetail}
          onOpenChange={setIsOpenFeeDetail}>
          <SwapFeeInfo route={quote} />
        </Sheet>
      )}
      {isOpenProvidersDetail && (
        <Sheet
          snapPoints={[30]}
          hasHandle
          isOpen={isOpenProvidersDetail}
          onOpenChange={setIsOpenProvidersDetail}>
          <YStack pt="$2" gap="$2" px="$4" w="$full">
            <Text w="$full" weight="bold" textAlign="center">
              Providers
            </Text>
            {quote.providers
              .filter(it => !!it)
              .map(({ provider }) => (
                <XStack key={provider.name} alignItems="center" gap="$2">
                  <ProviderImage source={provider.logoURI} />
                  <Text size="small">{provider.name}</Text>
                </XStack>
              ))}
          </YStack>
        </Sheet>
      )}
    </YStack>
  );
};
