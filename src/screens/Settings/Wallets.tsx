import { Separator, XStack, YStack } from 'tamagui';
import { setStringAsync } from 'expo-clipboard';

// Constants
import { ChainSymbol } from '@/constants';

// Components
import { WalletsSelect, Text } from '@/components';
import { MainLayout } from '@/layouts';

// Icons
import {
  CopyIcon,
  EthereumIcon,
  Logo,
  TokenArbitrumOneIcon,
  TokenBNBSmartChainIcon,
  TokenBaseIcon,
  TokenEthereumIcon,
  TokenSolanaIcon,
  UnlinkIcon,
} from '@/icons';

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
        icon: <Logo width="$6" height="$6" />,
        value: wallet.publicAddress,
      })) || [];

  const solanaWalletsList =
    activeWallets
      ?.filter(wallet => wallet.chainType === ChainSymbol.Solana)
      ?.map(wallet => ({
        icon: <Logo width="$6" height="$6" />,
        value: wallet.publicAddress,
      })) || [];

  const handleCopyToClipboard = async (address: string) => {
    await setStringAsync(address);
  };

  return (
    <MainLayout
      contentContainerStyle={{
        paddingBottom: 24,
        backgroundColor: '$green60',
      }}>
      <YStack flex={1} w="$full" px="$6">
        <YStack
          py="$4"
          px="$4.5"
          br="$4"
          bw="$px"
          borderColor="$green70"
          bg="$green80"
          minHeight="$20">
          <XStack justifyContent="space-between" alignItems="center">
            <XStack
              backgroundColor="$green70"
              borderRadius="$3"
              width="$12"
              height="$12"
              alignItems="center"
              justifyContent="center">
              <Logo width="$8" height="$8" />
            </XStack>
            <YStack>
              <Text>Passkey smart account</Text>
              <Text variant="secondary">
                Enjoy effortless cross-chain swaps
              </Text>
            </YStack>
          </XStack>
          <Separator borderColor="$green70" mt="$4" />

          <YStack gap="$3" my="$4">
            <XStack justifyContent="space-between">
              <XStack alignItems="center">
                <XStack minWidth="$16">
                  <Text>EVM</Text>
                </XStack>
                <XStack gap="$3" opacity={0.8} alignItems="center">
                  <Text size="small">
                    {truncateCode(evmWallet?.publicAddress || '')}
                  </Text>
                  <XStack
                    alignItems="center"
                    pressStyle={{
                      backgroundColor: '$green70',
                      opacity: 0.5,
                    }}
                    onPress={() =>
                      handleCopyToClipboard(evmWallet?.publicAddress || '')
                    }>
                    <CopyIcon mt="$2" />
                  </XStack>
                </XStack>
              </XStack>
              <XStack alignItems="center">
                <EthereumIcon r={-32} width="$7" height="$7" />
                <TokenArbitrumOneIcon mb="$1" r={-20} width="$6" height="$6" />
                <TokenBaseIcon mb="$1" r={-10} width="$6" height="$6" />
                <TokenBNBSmartChainIcon mb="$1" width="$6" height="$6" />
              </XStack>
            </XStack>
            <XStack justifyContent="space-between">
              <XStack alignItems="center">
                <XStack minWidth="$16">
                  <Text>Solana</Text>
                </XStack>
                <XStack gap="$3" opacity={0.8} alignItems="center">
                  <Text size="small">
                    {truncateCode(solanaWallet?.publicAddress || '')}
                  </Text>
                  <XStack
                    alignItems="center"
                    pressStyle={{
                      backgroundColor: '$green70',
                      opacity: 0.5,
                    }}
                    onPress={() =>
                      handleCopyToClipboard(solanaWallet?.publicAddress || '')
                    }>
                    <CopyIcon mt="$2" />
                  </XStack>
                </XStack>
              </XStack>
              <XStack alignItems="center">
                <TokenSolanaIcon mb="$1" />
              </XStack>
            </XStack>
          </YStack>
        </YStack>

        <YStack pt="$8" gap="$4">
          <Text size="large">Active wallets</Text>
          <Text variant="secondary" size="small">
            Set your active wallets for EVM and Solana swaps. Only assets from
            active wallets will be shown in your portfolio balance
          </Text>

          <YStack gap="$4">
            <XStack justifyContent="space-between">
              <XStack gap="$3" alignItems="center">
                <TokenEthereumIcon width="$6" height="$6" />
                <Text>EVM</Text>
              </XStack>
              <XStack gap="$2" alignItems="center">
                <UnlinkIcon />
                <Text>Disconnect</Text>
              </XStack>
            </XStack>
            <WalletsSelect
              options={evmWalletsList}
              defaultValue={evmWalletsList[0]}
            />
          </YStack>
          <YStack gap="$4">
            <XStack justifyContent="space-between">
              <XStack gap="$3" alignItems="center">
                <TokenSolanaIcon width="$6" height="$6" />
                <Text>Solana</Text>
              </XStack>
              <XStack gap="$2" alignItems="center">
                <UnlinkIcon />
                <Text>Disconnect</Text>
              </XStack>
            </XStack>
            <WalletsSelect
              options={solanaWalletsList}
              defaultValue={solanaWalletsList[0]}
            />
          </YStack>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
