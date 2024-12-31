import { useState } from 'react';
import { XStack, YStack } from 'tamagui';
import QRCode from 'react-native-qrcode-svg';
import { Text } from '../Text';
import { CopyButton } from '../CopyButton';
import { getChainName, getIconByChainId, truncateCode } from '@/utils';
import { ChainSelect } from '../ChainSelect';
import { WarningIcon } from '@/icons';
import { AssetAddress } from '@/interfaces';

interface DepositQRProps {
  addresses: AssetAddress[];
  selectedToken: string;
}

export const DepositQR = ({ addresses, selectedToken }: DepositQRProps) => {
  const [selectedChain, setSelectedChain] = useState(addresses[0]);

  return (
    <YStack width="$full" gap="$4">
      <YStack
        width="$full"
        borderWidth="$px"
        borderColor="$borderPrimary"
        borderRadius="$5"
        gap="$6"
        alignItems="center"
        overflow="hidden">
        <ChainSelect
          addresses={addresses}
          selectedChain={selectedChain}
          onSelectedChain={setSelectedChain}
        />

        <QRCode size={200} value={selectedChain.address} />

        <XStack
          width="$full"
          alignItems="center"
          justifyContent="space-between"
          p="$4.5"
          borderTopWidth="$px"
          borderTopColor="$borderPrimary">
          <XStack alignItems="center" justifyContent="space-between" gap="$2">
            {getIconByChainId(selectedChain.chainId)}
            <Text size="small" opacity={0.8}>
              {truncateCode(selectedChain.address)}
            </Text>
          </XStack>
          <CopyButton value={selectedChain.address} />
        </XStack>
      </YStack>

      <XStack
        p="$4"
        borderWidth="$px"
        borderColor="$borderPrimary"
        borderRadius="$5"
        gap="$3">
        <WarningIcon />
        <Text size="small" opacity={0.8} flex={1}>
          Only deposit {selectedToken.toUpperCase()} on{' '}
          {getChainName(selectedChain.chainId)}.  Deposits of other assets or
          from other networks could be lost.
        </Text>
      </XStack>
    </YStack>
  );
};
