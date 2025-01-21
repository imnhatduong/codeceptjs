import { Separator, XStack, YStack } from 'tamagui';
import { setStringAsync } from 'expo-clipboard';

// Constants
import { ChainSymbol } from '@/constants';

// Components
import { WalletsSelect, Text } from '@/components';
import { MainLayout } from '@/layouts';

// Icons
import {
  EthereumIcon,
  Logo,
  TokenArbitrumOneIcon,
  TokenBNBSmartChainIcon,
  TokenBaseIcon,
  TokenEthereumIcon,
  TokenSolanaIcon,
} from '@/icons';
import { Copy, Unlink } from '@tamagui/lucide-icons';

// Apis
import { useGetWallets } from '@/apis';

// Utils
import { truncateCode } from '@/utils';

export const WalletsScreen = () => {
  const { data: wallets } = useGetWallets(false);
  const activeWallets = wallets?.filter(wallet => wallet.isActive);

  const evmWallet = activeWallets?.find(
    wallet => wallet.chainType === ChainSymbol.EVM,
  );
  const solanaWallet = activeWallets?.find(
    wallet => wallet.chainType === ChainSymbol.Solana,
  );

  const evmWalletsList =
    activeWallets
      ?.filter(wallet => wallet.chainType === ChainSymbol.EVM)
      ?.map(wallet => ({
        icon: <Logo width="$4.5" height="$4.5" />,
        value: wallet.publicAddress,
      })) || [];

  const solanaWalletsList =
    activeWallets
      ?.filter(wallet => wallet.chainType === ChainSymbol.Solana)
      ?.map(wallet => ({
        icon: <Logo width="$4.5" height="$4.5" />,
        value: wallet.publicAddress,
      })) || [];

  const handleCopyToClipboard = async (address: string) => {
    await setStringAsync(address);
  };

  const walletAddresses = [
    {
      title: 'EVM',
      value: evmWallet?.publicAddress || '',
      chains: (
        <XStack alignItems="center">
          <EthereumIcon r={-20} width="$5" height="$5" mt="$1" />
          <TokenArbitrumOneIcon r={-12} width="$4.5" height="$4.5" />
          <TokenBaseIcon r={-6} width="$4.5" height="$4.5" />
          <TokenBNBSmartChainIcon width="$4.5" height="$4.5" />
        </XStack>
      ),
      walletList: evmWalletsList,
      icon: <TokenEthereumIcon width="$4.5" height="$4.5" />,
    },
    {
      title: 'Solana',
      value: solanaWallet?.publicAddress || '',
      chains: <TokenSolanaIcon width="$4.5" height="$4.5" />,
      walletList: solanaWalletsList,
      icon: <TokenSolanaIcon width="$4.5" height="$4.5" />,
    },
  ];

  return (
    <MainLayout
      contentContainerStyle={{
        paddingBottom: 24,
        backgroundColor: '$green60',
      }}>
      <YStack flex={1} w="$full" px="$6" gap="$6">
        <YStack
          p="$4"
          br="$4"
          bw="$px"
          borderColor="$borderPrimary"
          bg="$green60"
          gap="$4">
          <XStack alignItems="center" gap="$4">
            <XStack
              backgroundColor="$green70"
              borderRadius="$3"
              width="$12"
              height="$12"
              alignItems="center"
              justifyContent="center">
              <Logo width="$8" height="$8" color="$white10" />
            </XStack>

            <YStack flex={1}>
              <Text weight="medium">Passkey smart account</Text>
              <Text size="small" opacity={0.8}>
                Enjoy effortless cross-chain swaps
              </Text>
            </YStack>
          </XStack>

          <Separator borderColor="$green70" />

          <YStack gap="$2">
            {walletAddresses.map(({ title, value, chains }) => (
              <XStack justifyContent="space-between" key={title}>
                <XStack alignItems="center" gap="$3">
                  <Text
                    weight="medium"
                    minWidth={50}
                    size="small"
                    flexShrink={0}>
                    {title}
                  </Text>

                  <XStack
                    gap="$3"
                    opacity={0.5}
                    alignItems="center"
                    pressStyle={{
                      backgroundColor: '$green70',
                    }}
                    onPress={() => handleCopyToClipboard(value)}>
                    <Text size="small">{truncateCode(value)}</Text>
                    <Copy size={16} />
                  </XStack>
                </XStack>

                <XStack alignItems="center">{chains}</XStack>
              </XStack>
            ))}
          </YStack>
        </YStack>

        <YStack gap="$4">
          <YStack gap="$2">
            <Text weight="medium">Active wallets</Text>
            <Text opacity={0.8} size="small">
              Set your active wallets for EVM and Solana swaps. Only assets from
              active wallets will be shown in your portfolio balance.
            </Text>
          </YStack>

          {walletAddresses.map(({ title, walletList, icon }) => (
            <YStack gap="$2" key={`disconnect-wallet-${title}`}>
              <XStack justifyContent="space-between">
                <XStack gap="$2" alignItems="center">
                  {icon}
                  <Text weight="medium">{title}</Text>
                </XStack>

                <XStack gap="$2" alignItems="center">
                  <Unlink size={14} />
                  <Text weight="medium">Disconnect</Text>
                </XStack>
              </XStack>

              <WalletsSelect
                options={walletList}
                defaultValue={walletList[0]}
              />
            </YStack>
          ))}
        </YStack>
      </YStack>
    </MainLayout>
  );
};
