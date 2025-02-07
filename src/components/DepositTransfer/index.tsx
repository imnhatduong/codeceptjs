import { XStack, YStack } from 'tamagui';
import { Text } from '../Text';
import { Button } from '../Button';
import { InputField } from '../InputField';
import { ChainSelect } from '../ChainSelect';
import { useState } from 'react';
import { ASSET_DETAIL_MOCK, ASSET_MOCK } from '@/mocks/assets';
import { truncateCode } from '@/utils';
import { ChevronDown, Unlink } from '@tamagui/lucide-icons';
import { TokenEthereumIcon, WalletMetaMaskIcon } from '@/icons';
import { Sheet } from '../Sheet';

interface DepositTransferProps {
  onUnlink: () => void;
  onSubmit: () => void;
}

export const DepositTransfer = ({
  onUnlink,
  onSubmit,
}: DepositTransferProps) => {
  const tokens = ASSET_MOCK;
  const [selectedChain, setSelectedChain] = useState<number | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedToken, setSelectedToken] = useState(tokens[0]);

  const handleOpenSelectToken = () => {
    setIsSheetOpen(true);
  };

  const handleSelectToken = (token: (typeof tokens)[0]) => {
    setSelectedToken(token);
    setIsSheetOpen(false);
  };

  return (
    <YStack flex={1} gap="$6" justifyContent="space-between">
      <YStack gap="$4">
        <YStack gap="$2">
          <Text>Wallet</Text>

          <Button
            testID="unlink-button"
            variant="outline"
            p="$4.5"
            justifyContent="flex-start"
            textStyle={{ flex: 1 }}
            startIcon={<WalletMetaMaskIcon />}
            endIcon={<Unlink size={16} />}
            onPress={onUnlink}>
            {truncateCode(ASSET_DETAIL_MOCK.addresses[0].address)}
          </Button>
        </YStack>

        <YStack gap="$2">
          <Text>Network</Text>

          <ChainSelect
            canSelectAll={false}
            borderWidth="$px"
            borderColor="$borderPrimary"
            borderRadius="$xl"
            backgroundColor="$green80"
            selectedChainId={selectedChain}
            onSelectedChain={setSelectedChain}
          />
        </YStack>

        <YStack gap="$2">
          <XStack w="$full" justifyContent="space-between">
            <Text>Amount</Text>
            <XStack gap="$1">
              <Text opacity={0.8}>Balance:</Text>
              <Text weight="medium">7.95 {selectedToken.name}</Text>
            </XStack>
          </XStack>

          <InputField
            size="large"
            hintText="-"
            hintTextProps={{
              weight: 'medium',
              variant: 'default',
              opacity: 0.8,
            }}
            keyboardType="decimal-pad"
            inputMode="decimal"
            returnKeyType="done"
            rightElement={
              <Button
                testID="select-token-button"
                fit
                variant="outline"
                bg="$green40"
                px="$4"
                borderRadius="$full"
                shadowColor="$shadowPrimary"
                shadowOffset={{ width: 0, height: 4 }}
                shadowOpacity={0.25}
                shadowRadius={4}
                elevationAndroid={4}
                startIcon={<TokenEthereumIcon width="$5" height="$5" />}
                endIcon={<ChevronDown size={20} />}
                textStyle={{ weight: 'medium' }}
                onPress={handleOpenSelectToken}>
                {selectedToken.symbol}
              </Button>
            }
          />

          <Sheet
            isOpen={isSheetOpen}
            label="Select Token"
            onOpenChange={setIsSheetOpen}>
            <YStack gap="$4">
              {tokens.map(token => (
                <XStack
                  key={token.id}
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
                  onPress={() => handleSelectToken(token)}>
                  <TokenEthereumIcon />
                  <Text>{token.name}</Text>
                </XStack>
              ))}
            </YStack>
          </Sheet>
        </YStack>
      </YStack>

      <Button onPress={onSubmit}>Deposit {selectedToken.symbol}</Button>
    </YStack>
  );
};
