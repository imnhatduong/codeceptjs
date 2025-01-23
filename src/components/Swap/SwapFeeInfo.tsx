import { getRouteFees } from '@/utils/swap';
import { Quote } from '@defi-app/sdk';
import { styled, View, XStack, YStack } from 'tamagui';
import { Image } from 'expo-image';
import { maxBy } from '@/utils';
import { Zap } from '@tamagui/lucide-icons';
import { Text } from '../Text';
import { SwapFeeInfoItem } from './SwapFeeInfoItem';

const ProviderImage = styled(Image, {
  name: 'ProviderImage',
  width: 16,
  height: 16,
  objectFit: 'cover',
  borderRadius: 8,
});

export const SwapFeeInfo = ({ route }: { route: Quote }) => {
  const providers = route.providers
    .filter(it => !!it)
    .filter(p => !!p.provider && p.feeUsd !== '0' && p.provider.logoURI);
  const inputAmount = route.sourceAmountUsd;
  const defiAppFee = 0;
  const gasFee = route.feeInUsd;
  const providerFee = route.providerFeeUsd;

  const slippageLowerBound = 0;
  const slippageUpperBound =
    route.destinationAmountBeforeFeeUsd -
    route.destinationAmountMinBeforeFeeUsd;

  const { totalLowerBound, totalUpperBound } = getRouteFees(route);
  const mostExpensiveProvider = maxBy(providers, p =>
    Number.parseFloat(p.feeUsd),
  );
  const otherProviders = providers.filter(p => p !== mostExpensiveProvider);
  const otherProvidersCost =
    providerFee -
    (mostExpensiveProvider
      ? Number.parseFloat(mostExpensiveProvider.feeUsd)
      : 0);

  return (
    <YStack gap="$2" py="$4">
      {mostExpensiveProvider && mostExpensiveProvider.feeUsd !== '0' && (
        <SwapFeeInfoItem
          label={`${mostExpensiveProvider.provider.name} Fee`}
          value={Number.parseFloat(mostExpensiveProvider.feeUsd)}
          inputAmount={inputAmount}
        />
      )}
      <SwapFeeInfoItem
        label="Defi App"
        value={defiAppFee === 0 ? 'FREE' : defiAppFee}
        valueColor="#4D806F"
        valueIcon={<Zap size={14} color="#A3CC9F" fill="#4D806F" />}
        inputAmount={inputAmount}
      />
      <SwapFeeInfoItem label="Gas" value={gasFee} />
      {otherProviders.length > 0 && otherProvidersCost !== 0 && (
        <SwapFeeInfoItem
          label={
            <XStack gap="$1" alignItems="center">
              <Text size="small">Other providers</Text>
              <XStack>
                {otherProviders.map(({ provider }, index) => (
                  <ProviderImage
                    key={provider.name}
                    source={provider.logoURI}
                    ml={index === 0 ? 0 : -5}
                  />
                ))}
              </XStack>
            </XStack>
          }
          value={otherProvidersCost}
          inputAmount={inputAmount}
        />
      )}
      <SwapFeeInfoItem
        label="Slippage"
        value={
          slippageLowerBound === slippageUpperBound
            ? slippageLowerBound
            : [slippageLowerBound, slippageUpperBound]
        }
        inputAmount={inputAmount}
      />
      <View w="$full" h="$px" bg="$borderPrimary" />
      <SwapFeeInfoItem
        label="Total"
        value={
          totalLowerBound === totalUpperBound
            ? totalLowerBound
            : [totalLowerBound, totalUpperBound]
        }
        inputAmount={inputAmount}
      />
    </YStack>
  );
};
