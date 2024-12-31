import { useState } from 'react';
import { ChevronDownIcon } from '@/icons';
import { GetProps, XStack, YStack } from 'tamagui';
import { AssetAddress } from '@/interfaces';
import { getChainName, getIconByChainId } from '@/utils';
import { Button } from '../Button';
import { Sheet } from '../Sheet';
import { Text } from '../Text';

interface ChainSelectProps extends GetProps<typeof Button> {
  selectedChain: AssetAddress;
  addresses: AssetAddress[];
  onSelectedChain: (chain: AssetAddress) => void;
}

export const ChainSelect = ({
  selectedChain,
  addresses,
  onSelectedChain,
  ...props
}: ChainSelectProps) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleOpenSheet = () => {
    setIsSheetOpen(true);
  };

  const handleSelectChain = (chain: AssetAddress) => {
    onSelectedChain(chain);
    setIsSheetOpen(false);
  };

  return (
    <>
      <Button
        variant="ghost"
        p="$4.5"
        justifyContent="flex-start"
        borderBottomWidth="$px"
        borderBottomColor="$borderPrimary"
        borderRadius="$0"
        textStyle={{ flex: 1 }}
        startIcon={getIconByChainId(selectedChain.chainId)}
        endIcon={<ChevronDownIcon />}
        onPress={handleOpenSheet}
        {...props}>
        {getChainName(selectedChain.chainId)}
      </Button>

      <Sheet
        isOpen={isSheetOpen}
        label="Select Network"
        onOpenChange={setIsSheetOpen}>
        <YStack gap="$4">
          {addresses.map(chain => (
            <XStack
              key={chain.chainId}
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
              onPress={() => handleSelectChain(chain)}>
              {getIconByChainId(chain.chainId)}
              <Text>{getChainName(chain.chainId)}</Text>
            </XStack>
          ))}
        </YStack>
      </Sheet>
    </>
  );
};
