import { MainLayout } from '@/layouts';
import { YStack } from 'tamagui';
import { Text, TokenSelection } from '@/components';
import { useState } from 'react';
import { DEFAULT_CHAIN_LIST, SCREENS } from '@/constants';
import { DepositStackScreenProps } from '@/interfaces';
import { ASSET_MOCK } from '@/mocks/assets';

type DepositTokenSelectionProps = DepositStackScreenProps<
  typeof SCREENS.DEPOSIT_TOKEN_SELECTION
>;

export const DepositTokenSelectionScreen = ({
  navigation,
}: DepositTokenSelectionProps) => {
  const [selectedChain, setSelectedChain] = useState(DEFAULT_CHAIN_LIST[0]);

  const handleSelectToken = (apiSymbol: string) => {
    navigation.navigate(SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT, { apiSymbol });
  };

  return (
    <MainLayout>
      <YStack w="$full" flex={1} flexBasis={0} px="$6" gap="$4">
        <YStack gap="$2">
          <Text size="extraLarge" weight="bold">
            Deposit crypto
          </Text>
          <Text size="small" opacity={0.8}>
            Select the token you’d like to deposit
          </Text>
        </YStack>

        <TokenSelection
          selectedChain={selectedChain.name}
          tokens={ASSET_MOCK} // TODO: Will replace with data from API
          onSearch={() => ({})}
          onSelectChain={setSelectedChain}
          onSelectToken={handleSelectToken}
        />
      </YStack>
    </MainLayout>
  );
};
