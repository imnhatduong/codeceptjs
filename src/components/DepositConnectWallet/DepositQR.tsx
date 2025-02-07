import { useEffect, useMemo, useState } from 'react';
import { View, XStack, YStack } from 'tamagui';
import QRCode from 'react-native-qrcode-svg';

// Components
import { Text } from '../Text';
import { CopyButton } from '../CopyButton';
import { ChainSelect } from '../ChainSelect';
import { CircleAlert } from '@tamagui/lucide-icons';

// Constants
import { AssetAddress, Wallet } from '@/interfaces';
import { CHAINS_ALL, ChainSymbol, SUPPORTED_CHAINS } from '@/constants';

// Utils
import {
  getChainName,
  getIconByChainId,
  isSolanaChainId,
  truncateCode,
} from '@/utils';

interface DepositQRProps {
  addresses: AssetAddress[];
  selectedToken: string;
  depositAddresses: Wallet[];
  defaultChainId: number | null;
}

export const DepositQR = ({
  addresses,
  selectedToken,
  depositAddresses,
  defaultChainId,
}: DepositQRProps) => {
  const [selectedChain, setSelectedChain] = useState<number | null>(
    defaultChainId,
  );

  const supportedChains = useMemo((): string[] => {
    if (!addresses) return [];

    const availableChainIds = new Set(
      SUPPORTED_CHAINS.map(chain => chain.id.toString()),
    );
    const assetChainIds = addresses.map(address => address.chainId);

    const filteredChainIds = assetChainIds.filter(
      chainId => availableChainIds.has(chainId) || isSolanaChainId(chainId),
    );

    return filteredChainIds;
  }, [addresses]);

  const availableChainIds = CHAINS_ALL.filter(chainId =>
    supportedChains.includes(chainId?.toString()),
  );

  const selectedDeposit = depositAddresses.find(a =>
    isSolanaChainId(selectedChain || '')
      ? a.chainType === ChainSymbol.Solana && a.isActive
      : a.chainType === ChainSymbol.EVM && a.isActive,
  );

  const selectedChainAddress = selectedDeposit?.publicAddress || '';

  const error = selectedDeposit?.isEmbedded
    ? null
    : `You cannot deposit to your own external wallet: ${truncateCode(selectedDeposit?.eoaSignerAddress || '')}`;

  useEffect(() => {
    if (!selectedChain) {
      setSelectedChain(Number(supportedChains[0]));
    }
  }, [selectedChain, supportedChains]);

  return (
    <YStack testID="deposit-qr" width="$full" gap="$4">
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
          supportedChains={availableChainIds}
          selectedChainId={selectedChain}
          onSelectedChain={setSelectedChain}
        />

        {!error && (
          <>
            {selectedChainAddress && (
              <QRCode size={200} value={selectedChainAddress} />
            )}

            <XStack
              width="$full"
              alignItems="center"
              justifyContent="space-between"
              p="$4.5"
              borderTopWidth="$px"
              borderTopColor="$borderPrimary">
              <XStack
                alignItems="center"
                justifyContent="space-between"
                gap="$2">
                {getIconByChainId(selectedChain)}
                <Text size="small" opacity={0.8}>
                  {truncateCode(selectedChainAddress)}
                </Text>
              </XStack>
              <CopyButton value={selectedChainAddress} />
            </XStack>
          </>
        )}
      </YStack>

      {!error ? (
        <XStack
          p="$4"
          borderWidth="$px"
          borderColor="$borderPrimary"
          borderRadius="$5"
          gap="$3"
          bg="$white70">
          <View mt="$0.5">
            <CircleAlert size={16} />
          </View>
          <Text size="small" opacity={0.8} flex={1}>
            Only deposit {selectedToken?.toUpperCase()} on{' '}
            {getChainName(selectedChain)}. Deposits of other assets or from
            other networks could be lost.
          </Text>
        </XStack>
      ) : (
        <XStack
          mt="$4"
          bg="$orange40"
          p="$4"
          borderRadius="$4"
          bw={1}
          borderColor="$orange30">
          <Text size="small">{error}</Text>
        </XStack>
      )}
    </YStack>
  );
};
