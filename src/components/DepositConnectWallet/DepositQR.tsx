import { useState } from 'react';
import { View, XStack, YStack } from 'tamagui';
import QRCode from 'react-native-qrcode-svg';
import { Text } from '../Text';
import { CopyButton } from '../CopyButton';
import { getChainName, getIconByChainId, truncateCode } from '@/utils';
import { ChainSelect } from '../ChainSelect';
import { WarningIcon } from '@/icons';
import { AssetAddress } from '@/interfaces';
import { CHAINS_ALL } from '@/constants';

interface DepositQRProps {
  addresses: AssetAddress[];
  selectedToken: string;
}

export const DepositQR = ({ addresses, selectedToken }: DepositQRProps) => {
  const [selectedChain, setSelectedChain] = useState<number | null>(
    CHAINS_ALL[0],
  );

  const selectedChainAddress =
    addresses.find(a => Number(a.chainId) === selectedChain)?.address || '';

  return (
    <YStack width="$full" gap="$4">
      <YStack
        width="$full"
        borderWidth="$px"
        borderColor="$borderPrimary"
        borderRadius="$5"
        gap="$6"
        alignItems="center"
        overflow="hidden"
        bg="$white70">
        <ChainSelect
          canSelectAll={false}
          selectedChainId={selectedChain}
          onSelectedChain={setSelectedChain}
        />

        <QRCode size={200} value={selectedChainAddress} />

        <XStack
          width="$full"
          alignItems="center"
          justifyContent="space-between"
          p="$4.5"
          borderTopWidth="$px"
          borderTopColor="$borderPrimary">
          <XStack alignItems="center" justifyContent="space-between" gap="$2">
            {getIconByChainId(selectedChain)}
            <Text size="small" opacity={0.8}>
              {truncateCode(selectedChainAddress)}
            </Text>
          </XStack>
          <CopyButton value={selectedChainAddress} />
        </XStack>
      </YStack>

      <XStack
        p="$4"
        borderWidth="$px"
        borderColor="$borderPrimary"
        borderRadius="$5"
        gap="$3"
        bg="$white70">
        <View mt="$0.5">
          <WarningIcon />
        </View>
        <Text size="small" opacity={0.8} flex={1}>
          Only deposit {selectedToken.toUpperCase()} on{' '}
          {getChainName(selectedChain)}. Deposits of other assets or from other
          networks could be lost.
        </Text>
      </XStack>
    </YStack>
  );
};
