import {
  RouteProp,
  useFocusEffect,
  useNavigationState,
} from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCallback, useState } from 'react';
import {
  BottomTabBarButtonProps,
  BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { YStack, Image, XStack, View, ViewProps } from 'tamagui';

// Constants
import { SCREENS } from '@/constants';
import { DashboardStackScreenProps, BottomTabParamList } from '@/interfaces';
import { colors } from '@/themes/colors';

// Component
import {
  DegenArenaDashboardScreen,
  DegenArenaHeader,
  HistoryScreen,
  HomeScreen,
  SettingsScreen,
} from '@/screens';
import { PortfolioHeader } from '@/screens/Home/PortfolioHeader';
import { FullscreenLoading, Sheet, Text } from '@/components';
import { Logo } from '@/icons';
import {
  Clock,
  Search,
  Swords,
  ArrowRightLeft,
  ArrowDown,
  ArrowUp,
  ChevronRight,
  ChartCandlestick,
  TrendingUp,
  User,
} from '@tamagui/lucide-icons';
import { DegenArenaOnboardingNavigator } from './DegenArenaOnboardingNavigator';
import { useShallow } from 'zustand/shallow';
import { useIsUserEnrolledInArena } from '@/apis/points';
import { useAuthStore } from '@/stores';
import { audioManager } from '@/configs';

const Tab = createBottomTabNavigator<BottomTabParamList>();

const TabBarIconMaps = {
  [SCREENS.HOME]: (color: string) => (
    <Logo width="$6" height="$6" color={color} />
  ),
  [SCREENS.DEGEN_ARENA]: (color: string) => <Swords color={color} />,
  [SCREENS.SWAP_PLACEHOLDER]: () => (
    <Image
      mt="$2"
      w="$15"
      h="$15"
      src={require('@/assets/images/bottom-tab-action.png')}
    />
  ),
  [SCREENS.HISTORY]: (color: string) => <Clock color={color} />,
  [SCREENS.SETTINGS]: (color: string) => <User color={color} />,
};

const renderTabBarIcon =
  (name: keyof typeof TabBarIconMaps) =>
  ({ color, focused }: { color: string; focused: boolean }) => (
    <View
      w="$full"
      flex={1}
      pt={5}
      transform={[{ translateY: -5 }]}
      alignItems="center"
      justifyContent="center"
      borderTopWidth="$0.5"
      borderTopColor={focused ? '$white10' : 'transparent'}>
      {TabBarIconMaps[name](color)}
    </View>
  );

const renderTabBarButton =
  (name: keyof typeof TabBarIconMaps) => (props: BottomTabBarButtonProps) => (
    <View {...(props as ViewProps)} testID={`tab-bar-button-${name}`} />
  );

const TAB_BAR_MORE_ACTIONS = [
  {
    label: 'Swap',
    description: 'Exchange one asset for another',
    icon: <ArrowRightLeft size={20} />,
    destination: SCREENS.SWAP_STACK,
  },
  {
    label: 'Earn',
    description: 'Grow your assets by earning interest',
    icon: <TrendingUp size={20} />,
    destination: SCREENS.SWAP_STACK,
    isComingSoon: true,
  },
  {
    label: 'Trade',
    description: 'Grow your assets by earning interest',
    icon: <ChartCandlestick size={20} />,
    destination: SCREENS.SWAP_STACK,
    isComingSoon: true,
  },
  {
    label: 'Deposit',
    description: 'Deposit crypto or cash',
    icon: <ArrowDown size={20} />,
    destination: SCREENS.DEPOSIT_STACK,
  },
  {
    label: 'Withdraw',
    description: 'Withdraw crypto or cash',
    icon: <ArrowUp size={20} />,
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
  const isOnboardingDegenArena = useAuthStore(
    useShallow(state => state.isOnboardingDegenArena),
  );
  const { data: isUserEnrolledInArena, isLoading: isLoadingEnrolledInArena } =
    useIsUserEnrolledInArena();

  const screenOptions = ({
    route,
  }: {
    route: RouteProp<BottomTabParamList, keyof BottomTabParamList>;
  }) => ({
    tabBarShowLabel: false,
    tabBarIcon: renderTabBarIcon(route.name),
    tabBarButton: renderTabBarButton(route.name),
    tabBarActiveTintColor: colors.white10,
    tabBarInactiveTintColor: '#788781',
    tabBarStyle: {
      height: insets.bottom + 72,
      paddingHorizontal: 8,
      borderTopWidth: 1,
      borderColor: colors.green70,
      elevation: 0,
      backgroundColor: colors.primary,
    },
    tabBarIconStyle: {
      flex: 1,
      width: '100%',
    } as const,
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

  const isInDashboardDegenArena =
    isUserEnrolledInArena && !isOnboardingDegenArena;

  const activeRoute = useNavigationState(state => state.routes[state.index]);

  useFocusEffect(
    useCallback(() => {
      if (activeRoute.state?.index === 1) {
        if (isInDashboardDegenArena) {
          audioManager.loadAndPlay(require('@/assets/audios/degen-arena.mp3'));
        } else {
          audioManager.loadAndPlay(
            require('@/assets/audios/landing-theme.mp3'),
          );
        }
      }
    }, [activeRoute.state?.index, isInDashboardDegenArena]),
  );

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
          listeners={({}) => ({
            tabPress: _ => {
              audioManager.stop();
            },
          })}
        />
        <Tab.Screen
          name={SCREENS.DEGEN_ARENA}
          component={
            isLoadingEnrolledInArena
              ? FullscreenLoading
              : isInDashboardDegenArena
                ? DegenArenaDashboardScreen
                : DegenArenaOnboardingNavigator
          }
          options={{
            ...options,
            ...(isInDashboardDegenArena
              ? {
                  header: ({ navigation }) => (
                    <DegenArenaHeader
                      title="Degen Arena"
                      iconLeft={<Search />}
                      showBackground={true}
                      onPressLeftIcon={() =>
                        navigation.navigate(SCREENS.FACTION_STACK, {
                          screen: SCREENS.DEGEN_ARENA_FACTION_SEARCH,
                        })
                      }
                    />
                  ),
                }
              : {
                  headerShown: false,
                  tabBarStyle: { display: 'none' },
                }),
          }}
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
          options={{
            ...options,
            headerStyle: {
              borderWidth: 0,
            },
          }}
          listeners={({}) => ({
            tabPress: _ => {
              audioManager.stop();
            },
          })}
        />
        <Tab.Screen
          name={SCREENS.SETTINGS}
          component={SettingsScreen}
          options={{
            ...options,
            headerStyle: {
              borderWidth: 0,
            },
          }}
          listeners={({}) => ({
            tabPress: _ => {
              audioManager.stop();
            },
          })}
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
              { label, description, icon, isComingSoon, destination },
              index,
            ) => (
              <XStack
                testID={`more-actions-sheet-item-${label}`}
                key={label}
                alignItems="center"
                justifyContent="space-between"
                py="$4"
                onPress={() => {
                  if (isComingSoon) return;

                  navigation.navigate(destination);
                  setIsOpenSheet(false);
                  audioManager.stop();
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
                    {icon}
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

                <ChevronRight size={18} color={colors.black30} />
              </XStack>
            ),
          )}
        </Sheet>
      )}
    </>
  );
};
