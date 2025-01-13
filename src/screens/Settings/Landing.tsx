import { XStack, YStack } from 'tamagui';
import { setStringAsync } from 'expo-clipboard';

// Constants
import { ChainClassification, ChainSymbol, SCREENS } from '@/constants';

// Components
import { Button, Text } from '@/components';
import { MainLayout } from '@/layouts';
import {
  ChevronRightIcon,
  CopyIcon,
  Logo,
  ShieldIcon,
  UserIcon,
  WalletIcon,
} from '@/icons';

// Hooks
import { useAuth } from '@/hooks';

// Utils
import { truncateCode } from '@/utils';

// APIs
import { useGetWallets } from '@/apis';

// Interfaces
import { BottomTabScreenNavigationProps } from '@/interfaces';

type SettingsProps = BottomTabScreenNavigationProps<typeof SCREENS.SETTINGS>;

export const SettingsScreen = ({ navigation }: SettingsProps) => {
  const { data: wallets } = useGetWallets(false);

  const activeWallets = wallets?.filter(wallet => wallet.isActive);

  const { onLogout } = useAuth();
  const handleCopyToClipboard = async (address: string) => {
    await setStringAsync(address);
  };

  const handleNavigateWallets = () => {
    navigation.navigate(SCREENS.WALLETS);
  };

  const handleNavigateSecurity = () => {
    navigation.navigate(SCREENS.SECURITY_STACK, {
      screen: SCREENS.SECURITY,
    });
  };

  const menus = [
    {
      icon: <UserIcon />,
      title: 'Account details',
      onPress: () => navigation.navigate(SCREENS.ACCOUNT_DETAILS),
    },
    {
      icon: <ShieldIcon />,
      title: 'Security',
      onPress: handleNavigateSecurity,
    },
    {
      icon: <WalletIcon color="$white10" />,
      title: 'Wallets',
      onPress: handleNavigateWallets,
    },
  ];

  return (
    <MainLayout contentContainerStyle={{ paddingBottom: 24 }}>
      <YStack flex={1} w="$full" px="$6">
        <YStack
          py="$4"
          px="$4.5"
          br="$4"
          bw="$px"
          borderColor="$green70"
          bg="$green80">
          <Text size="large">Active wallets</Text>
          <YStack gap="$4" my="$4">
            {activeWallets?.map(({ chainType, publicAddress }) => {
              return (
                <XStack
                  key={publicAddress}
                  justifyContent="space-between"
                  alignItems="center"
                  gap="$3">
                  <XStack gap="$3">
                    <Logo width="$6" height="$6" />
                    <Text>
                      {chainType === ChainSymbol.Solana
                        ? ChainClassification.Solana
                        : ChainClassification.EVM}
                    </Text>
                  </XStack>
                  <XStack gap="$3">
                    <XStack
                      alignItems="center"
                      justifyContent="space-between"
                      gap="$2"
                      opacity={0.8}>
                      <Text size="small">{truncateCode(publicAddress, 4)}</Text>
                    </XStack>
                    <XStack
                      alignItems="center"
                      gap="$2"
                      pressStyle={{
                        backgroundColor: '$green70',
                        opacity: 0.5,
                      }}
                      onPress={() => handleCopyToClipboard(publicAddress)}>
                      <CopyIcon mt="$2" />
                    </XStack>
                  </XStack>
                </XStack>
              );
            })}
          </YStack>
        </YStack>

        <YStack mt="$4.5">
          {menus.map(({ icon, title, onPress }, index) => (
            <XStack
              key={title}
              onPress={onPress}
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
                <Text>{title}</Text>
              </XStack>
              <ChevronRightIcon />
            </XStack>
          ))}
        </YStack>

        <YStack mt="auto">
          <Button onPress={onLogout} variant="secondary">
            Sign out
          </Button>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
