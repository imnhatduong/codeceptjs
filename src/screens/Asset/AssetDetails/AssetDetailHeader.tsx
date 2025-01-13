import { XStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

// Constants
import { SCREENS, HEADER_HEIGHT } from '@/constants';

// Logic
import { useTokenDetails } from '@/apis';

// Components
import { Button } from '@/components';
import { AddressPicker } from './AddressPicker';
import { CandleStickChartIcon, CloseIcon, LineChartIcon } from '@/icons';
import { Search } from '@tamagui/lucide-icons';

type AssetDetailParams = {
  apiSymbol: string;
  isShowCandleStickChart?: boolean;
};

// NOTE: This feature is queued
const isDisabledToggleChartView = true;

export const AssetDetailHeader = ({
  navigation,
  route,
}: NativeStackHeaderProps) => {
  const insets = useSafeAreaInsets();

  const params = (route.params as AssetDetailParams) || {};
  const isShowCandleStickChart = params.isShowCandleStickChart ?? false;

  const { data: assetDetail, isLoading } = useTokenDetails(params.apiSymbol);

  const handlePress = () => {
    navigation.setParams({
      isShowCandleStickChart: !isShowCandleStickChart,
    });
  };

  return (
    <XStack
      h={HEADER_HEIGHT + insets.top}
      bg="$primary"
      justifyContent="space-between"
      alignItems="center"
      pt={insets.top}
      px="$6">
      <XStack
        onPress={() => {
          navigation.navigate(SCREENS.ASSET_STACK, {
            screen: SCREENS.ASSET_SEARCH,
          });
        }}>
        <Search width="$6" height="$6" />
      </XStack>

      <XStack gap="$2">
        {!isLoading && (
          <AddressPicker addresses={assetDetail?.addresses || []} />
        )}
        {!isDisabledToggleChartView && (
          <Button
            fit
            variant="secondary"
            px="$3"
            py="$1.5"
            minHeight="auto"
            backgroundColor="$white70"
            onPress={handlePress}>
            {isShowCandleStickChart ? (
              <CandleStickChartIcon />
            ) : (
              <LineChartIcon />
            )}
          </Button>
        )}
      </XStack>

      <XStack
        onPress={() => {
          navigation.goBack();
        }}>
        <CloseIcon width="$6" height="$6" />
      </XStack>
    </XStack>
  );
};
