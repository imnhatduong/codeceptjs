import { useCallback, useMemo } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { XStack, YStack } from 'tamagui';
import { setStringAsync } from 'expo-clipboard';
import { useEffect } from 'react';

// Constants
import { ChainClassification, ChainSymbol, SCREENS } from '@/constants';

// Components
import { Button, Text } from '@/components';
import { MainLayout } from '@/layouts';
import { Logo } from '@/icons';
import {
  User,
  Shield,
  Wallet,
  ChevronRight,
  Copy,
} from '@tamagui/lucide-icons';

// Hooks
import { useAuth } from '@/hooks';

// Utils
import { truncateCode } from '@/utils';

// APIs
import { useGetMFA, useGetWallets } from '@/apis';

// Interfaces
import { BottomTabScreenNavigationProps } from '@/interfaces';

type SettingsProps = BottomTabScreenNavigationProps<typeof SCREENS.SETTINGS>;

export const SettingsScreen = ({ navigation }: SettingsProps) => {
  const { data: wallets, refetch } = useGetWallets(false);
  const { refetch: refetchMFA } = useGetMFA();

  const activeWallets = useMemo(
    () => wallets?.filter(wallet => wallet.isActive),
    [wallets],
  );

  useFocusEffect(
    useCallback(() => {
      refetch();
      refetchMFA();
    }, [refetch, refetchMFA]),
  );

  const { onLogout } = useAuth();
  const handleCopyToClipboard = async (address: string) => {
    await setStringAsync(address);
  };

  const handleNavigateAccountDetails = () => {
    navigation.navigate(SCREENS.ACCOUNT_DETAILS);
  };

  const handleNavigateWallets = () => {
    navigation.navigate(SCREENS.WALLETS);
  };

  const handleNavigateSecurity = () => {
    navigation.navigate(SCREENS.SECURITY);
  };

  const menus = [
    {
      icon: <User size={20} />,
      title: 'Account details',
      onPress: handleNavigateAccountDetails,
    },
    {
      icon: <Shield size={20} />,
      title: 'Security',
      onPress: handleNavigateSecurity,
    },
    {
      icon: <Wallet size={20} />,
      title: 'Wallets',
      onPress: handleNavigateWallets,
    },
  ];

  return (
    <MainLayout contentContainerStyle={{ paddingBottom: 24 }}>
      <YStack flex={1} w="$full" px="$6" gap="$4">
        <YStack
          p="$4"
          br="$4"
          bw="$px"
          borderColor="$borderPrimary"
          bg="$green80"
          gap="$4">
          <Text size="large" weight="bold">
            Active wallets
          </Text>
          <YStack gap="$4">
            {activeWallets?.map(
              ({ chainType, publicAddress, isEmbedded, eoaSignerAddress }) => {
                const address =
                  isEmbedded || !eoaSignerAddress
                    ? publicAddress
                    : eoaSignerAddress;

                return (
                  <XStack
                    key={publicAddress}
                    justifyContent="space-between"
                    alignItems="center"
                    gap="$3">
                    <XStack gap="$3" alignItems="center">
                      <Logo width="$4.5" height="$4.5" />
                      <Text weight="medium">
                        {chainType === ChainSymbol.Solana
                          ? ChainClassification.Solana
                          : ChainClassification.EVM}
                      </Text>
                    </XStack>

                    <XStack
                      gap="$3"
                      alignItems="center"
                      pressStyle={{
                        backgroundColor: '$green70',
                        opacity: 0.5,
                      }}
                      onPress={() => handleCopyToClipboard(address)}>
                      <Text size="small" weight="medium" opacity={0.8}>
                        {truncateCode(address, 4)}
                      </Text>
                      <XStack alignItems="center" gap="$2">
                        <Copy size={16} opacity={0.8} />
                      </XStack>
                    </XStack>
                  </XStack>
                );
              },
            )}
          </YStack>
        </YStack>

        <YStack>
          {menus.map(({ icon, title, onPress }, index) => (
            <XStack
              key={title}
              onPress={onPress}
              alignItems="center"
              justifyContent="space-between"
              py="$4"
              borderBottomWidth={menus.length === index + 1 ? '$0' : '$px'}
              borderColor="$green70">
              <XStack alignItems="center" gap="$4">
                <XStack
                  backgroundColor="$green70"
                  borderRadius="$full"
                  width="$8"
                  height="$8"
                  alignItems="center"
                  justifyContent="center">
                  {icon}
                </XStack>
                <Text weight="medium">{title}</Text>
              </XStack>
              <ChevronRight size={20} opacity={0.8} />
            </XStack>
          ))}
        </YStack>

        <YStack mt="auto">
          <Button
            onPress={onLogout}
            variant="secondary"
            borderWidth="$px"
            borderColor="$borderPrimary">
            Sign out
          </Button>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
