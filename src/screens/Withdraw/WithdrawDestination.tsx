import { useState } from 'react';
import { View, XStack, YStack } from 'tamagui';

// Components
import { MainLayout } from '@/layouts';
import { Button, ChainSelect, InputField, Sheet, Text } from '@/components';

// Constants
import { SCREENS } from '@/constants';
import { WithdrawStackScreenProps } from '@/interfaces';

// Utils
import { ChevronDownIcon, TokenEthereumIcon } from '@/icons';
import { TriangleAlert } from '@tamagui/lucide-icons';
import { ASSET_MOCK } from '@/mocks/assets';

type WithdrawDestinationProps = WithdrawStackScreenProps<
  typeof SCREENS.WITHDRAW_DESTINATION
>;

export const WithdrawDestination = ({
  navigation,
}: WithdrawDestinationProps) => {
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

  const handleSubmit = () => {
    navigation.navigate(SCREENS.WITHDRAW_COMPLETE, {
      token: selectedToken.symbol,
      amount: '100',
    });
  };

  return (
    <MainLayout>
      <YStack width="$full" flex={1} px="$6" justifyContent="space-between">
        <YStack gap="$6" mb="$6">
          <YStack gap="$2">
            <Text>Address</Text>
            <InputField size="large" />
          </YStack>
          <YStack gap="$2">
            <Text>Network</Text>
            <ChainSelect
              borderWidth="$px"
              borderColor="$borderPrimary"
              borderRadius="$xl"
              backgroundColor="$green80"
              selectedChainId={selectedChain}
              onSelectedChain={setSelectedChain}
            />
          </YStack>
          <XStack w="$full" p="$4" borderRadius="$3" gap="$3" bg="$white70">
            <TriangleAlert size={16} mt="$1" />
            <Text size="small" flex={1}>
              The destination address must support Arbitrum. If not, you could
              lose your funds.
            </Text>
          </XStack>

          <YStack gap="$2">
            <XStack w="$full" justifyContent="space-between">
              <Text>Amount</Text>
              <XStack gap="$1">
                <Text opacity={0.8}>Balance:</Text>
                <Text weight="medium">7.95 {selectedToken.symbol}</Text>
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
                  endIcon={<ChevronDownIcon color="$white10" />}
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

          <YStack gap="$2">
            <Text>Quote</Text>

            <YStack
              bg="$white70"
              borderRadius="$xl"
              borderWidth="$px"
              borderColor="$borderPrimary">
              <XStack
                flex={1}
                justifyContent="space-between"
                borderBottomWidth="$px"
                borderColor="$borderPrimary">
                <View
                  flex={1}
                  justifyContent="center"
                  paddingHorizontal="$4"
                  paddingVertical="$3"
                  borderRightWidth="$px"
                  borderColor="$borderPrimary">
                  <Text size="small">Min. received</Text>
                  <XStack flex={1}>
                    <Text size="small">17.35 SOL</Text>
                    <Text size="small" opacity={0.8}>
                      ($3,065.20)
                    </Text>
                  </XStack>
                </View>
                <View
                  flex={1}
                  justifyContent="center"
                  paddingHorizontal="$4"
                  paddingVertical="$3">
                  <Text size="small">Estimated cost</Text>
                  <Text size="small">$8-13</Text>
                </View>
              </XStack>
              <XStack justifyContent="space-between">
                <View
                  flex={1}
                  justifyContent="center"
                  paddingHorizontal="$4"
                  paddingVertical="$3"
                  borderRightWidth="$px"
                  borderColor="$borderPrimary">
                  <Text size="small">Estimated time</Text>
                  <Text size="small">6:23</Text>
                </View>
                <View
                  flex={1}
                  justifyContent="center"
                  paddingHorizontal="$4"
                  paddingVertical="$3">
                  <Text size="small">Providers</Text>
                  <Text size="small">deBridge</Text>
                </View>
              </XStack>
            </YStack>
          </YStack>
        </YStack>

        <Button onPress={handleSubmit}>Transfer ETH</Button>
      </YStack>
    </MainLayout>
  );
};
