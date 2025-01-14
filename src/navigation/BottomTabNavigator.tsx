import { RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Fragment, useState } from 'react';
import {
  BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { YStack, Image, XStack } from 'tamagui';

// Constants
import { SCREENS } from '@/constants';
import { DashboardStackScreenProps, BottomTabParamList } from '@/interfaces';
import { colors } from '@/themes/colors';

// Component
import { HistoryScreen, HomeScreen, SettingsScreen } from '@/screens';
import { PortfolioHeader } from '@/screens/Home/PortfolioHeader';
import { Sheet, Text } from '@/components';
import {
  ArenaIcon,
  Logo,
  UserIcon,
  ChevronRightIcon,
  ArrowRightLeftIcon,
  TrendingUpIcon,
  CandleStickChartIcon,
  ArrowShortUpIcon,
  ArrowShortDownIcon,
} from '@/icons';
import { Clock } from '@tamagui/lucide-icons';

const Tab = createBottomTabNavigator<BottomTabParamList>();

const TabBarIconMaps = {
  [SCREENS.HOME]: ({ color }: { color: string }) => (
    <Logo width="$6" height="$6" color={color} />
  ),
  [SCREENS.DEGEN_ARENA]: ArenaIcon,
  [SCREENS.SWAP_PLACEHOLDER]: () => (
    <Image
      mt="$2"
      w="$15"
      h="$15"
      src={require('@/assets/images/bottom-tab-action.png')}
    />
  ),
  [SCREENS.HISTORY]: ({ color }: { color: string }) => <Clock color={color} />,
  [SCREENS.SETTINGS]: UserIcon,
};

// TODO: Will correct disable flag and destination screen
const TAB_BAR_MORE_ACTIONS = [
  {
    label: 'Swap',
    description: 'Exchange one asset for another',
    icon: ArrowRightLeftIcon,
    destination: SCREENS.SWAP_STACK,
  },
  {
    label: 'Earn',
    description: 'Grow your assets by earning interest',
    icon: TrendingUpIcon,
    destination: SCREENS.SWAP_STACK,
    isComingSoon: true,
  },
  {
    label: 'Trade',
    description: 'Grow your assets by earning interest',
    icon: CandleStickChartIcon,
    destination: SCREENS.SWAP_STACK,
    isComingSoon: true,
  },
  {
    label: 'Deposit',
    description: 'Deposit crypto or cash',
    icon: ArrowShortDownIcon,
    destination: SCREENS.DEPOSIT_STACK,
  },
  {
    label: 'Withdraw',
    description: 'Withdraw crypto or cash',
    icon: ArrowShortUpIcon,
    destination: SCREENS.WITHDRAW_STACK,
  },
];

type BottomTabNavigationProps = DashboardStackScreenProps<
  typeof SCREENS.BOTTOM_TAB
>;

export const BottomTabNavigation = ({
  navigation,
}: BottomTabNavigationProps) => {
  const insets = useSafeAreaInsets();
  const [isOpenSheet, setIsOpenSheet] = useState(false);

  const screenOptions = ({
    route,
  }: {
    route: RouteProp<BottomTabParamList, keyof BottomTabParamList>;
  }) => ({
    tabBarShowLabel: false,
    tabBarIcon: TabBarIconMaps[route.name],
    tabBarActiveTintColor: colors.white10,
    tabBarInactiveTintColor: '#788781',
    tabBarStyle: {
      height: 72,
      paddingTop: 12,
      paddingBottom: insets.bottom ? 24 : 10,
      paddingHorizontal: 8,
      borderTopWidth: 1,
      borderTopColor: colors.green70,
      elevation: 0,
      backgroundColor: colors.primary,
    },
  });

  const options: BottomTabNavigationOptions = {
    headerShown: true,
    headerStyle: {
      backgroundColor: colors.primary,
    },
    headerTitleStyle: {
      color: 'white',
    },
    headerTitleAlign: 'center',
  };

  return (
    <>
      <Tab.Navigator backBehavior="history" screenOptions={screenOptions}>
        <Tab.Screen
          name={SCREENS.HOME}
          component={HomeScreen}
          options={{
            header: PortfolioHeader,
            ...options,
          }}
        />
        <Tab.Screen
          name={SCREENS.DEGEN_ARENA}
          component={Fragment}
          options={options}
          listeners={({}) => ({
            tabPress: event => {
              event.preventDefault();
              navigation.navigate(SCREENS.DEGEN_ARENA_STACK);
            },
          })}
        />
        <Tab.Screen
          name={SCREENS.SWAP_PLACEHOLDER}
          component={YStack}
          listeners={({}) => ({
            tabPress: event => {
              event.preventDefault();
              setIsOpenSheet(true);
            },
          })}
        />
        <Tab.Screen
          name={SCREENS.HISTORY}
          component={HistoryScreen}
          options={options}
        />
        <Tab.Screen
          name={SCREENS.SETTINGS}
          component={SettingsScreen}
          options={options}
        />
      </Tab.Navigator>
      {isOpenSheet && (
        <Sheet
          isOpen={isOpenSheet}
          hasHandle
          snapPoints={[60]}
          onOpenChange={setIsOpenSheet}>
          {TAB_BAR_MORE_ACTIONS.map(
            (
              { label, description, icon: Icon, isComingSoon, destination },
              index,
            ) => (
              <XStack
                key={label}
                alignItems="center"
                justifyContent="space-between"
                py="$4"
                onPress={() => {
                  if (isComingSoon) return;

                  navigation.navigate(destination);
                  setIsOpenSheet(false);
                }}
                {...(!!index && {
                  borderTopWidth: '$px',
                  borderTopColor: '$borderPrimary',
                })}>
                <XStack alignItems="center" gap="$4">
                  <XStack
                    width="$8"
                    height="$8"
                    backgroundColor="$green30"
                    borderRadius="$full"
                    alignItems="center"
                    justifyContent="center"
                    opacity={isComingSoon ? 0.5 : 1}>
                    <Icon />
                  </XStack>

                  <YStack gap="$1">
                    <XStack alignItems="center" gap="$2">
                      <Text opacity={isComingSoon ? 0.5 : 1}>{label}</Text>

                      {isComingSoon && (
                        <Text
                          size="extraTiny"
                          variant="success"
                          p="$1"
                          bg="#13392C80"
                          borderRadius="$md">
                          Coming soon
                        </Text>
                      )}
                    </XStack>
                    <Text size="small" opacity={isComingSoon ? 0.25 : 0.8}>
                      {description}
                    </Text>
                  </YStack>
                </XStack>

                <ChevronRightIcon />
              </XStack>
            ),
          )}
        </Sheet>
      )}
    </>
  );
};
