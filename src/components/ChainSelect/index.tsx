import { useState } from 'react';
import { GetProps, XStack, YStack } from 'tamagui';

// Components
import { Button } from '../Button';
import { Sheet } from '../Sheet';
import { Text } from '../Text';

// Icons
import { ChevronDown } from '@tamagui/lucide-icons';
import { TokenAllIcon } from '@/icons';

// Utils
import { getChainName, getIconByChainId } from '@/utils';

interface ChainSelectProps extends GetProps<typeof Button> {
  selectedChainId: number | null;
  showTriggerIconOnly?: boolean;
  canSelectAll?: boolean;
  supportedChains?: number[];
  onSelectedChain: (chainId: number | null) => void;
}

export const ChainSelect = ({
  selectedChainId,
  showTriggerIconOnly = false,
  canSelectAll = true,
  supportedChains = [],
  onSelectedChain,
  ...props
}: ChainSelectProps) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleOpenSheet = () => {
    setIsSheetOpen(true);
  };

  const handleSelectChain = (chainId: number | null) => {
    onSelectedChain(chainId);
    setIsSheetOpen(false);
  };

  return (
    <>
      <Button
        testID="select-network-button"
        variant="ghost"
        justifyContent="flex-start"
        fit={showTriggerIconOnly}
        borderRadius="$0"
        {...(!showTriggerIconOnly && {
          startIcon: getIconByChainId(selectedChainId),
          endIcon: <ChevronDown size={20} testID="trigger-icon-button" />,
          borderBottomWidth: '$px',
          borderBottomColor: '$borderPrimary',
          p: '$4.5',
          textStyle: { flex: 1 },
        })}
        onPress={handleOpenSheet}
        {...props}>
        {showTriggerIconOnly
          ? getIconByChainId(selectedChainId)
          : getChainName(selectedChainId)}
      </Button>

      <Sheet
        isOpen={isSheetOpen}
        label="Select Network"
        snapPoints={[60]}
        onOpenChange={setIsSheetOpen}>
        <YStack gap="$4" testID="select-network-sheet">
          {canSelectAll && (
            <XStack
              px="$4"
              py="$3.5"
              gap="$3"
              bg="$green40"
              borderWidth="$px"
              borderColor="$borderPrimary"
              borderRadius="$xl"
              shadowColor="$shadowPrimary"
              shadowOffset={{ width: 0, height: 4 }}
              shadowOpacity={0.25}
              shadowRadius={4}
              elevationAndroid={4}
              pressStyle={{ bg: '$green50' }}
              onPress={() => handleSelectChain(null)}>
              <TokenAllIcon />
              <Text>All networks</Text>
            </XStack>
          )}

          {supportedChains.map(chainId => (
            <XStack
              key={chainId}
              testID={`chain-${chainId}-option`}
              px="$4"
              py="$3.5"
              gap="$3"
              bg="$green40"
              borderWidth="$px"
              borderColor="$borderPrimary"
              borderRadius="$xl"
              shadowColor="$shadowPrimary"
              shadowOffset={{ width: 0, height: 4 }}
              shadowOpacity={0.25}
              shadowRadius={4}
              elevationAndroid={4}
              pressStyle={{ bg: '$green50' }}
              onPress={() => handleSelectChain(chainId)}>
              {getIconByChainId(chainId)}
              <Text>{getChainName(chainId)}</Text>
            </XStack>
          ))}
        </YStack>
      </Sheet>
    </>
  );
};
