import { SCREENS } from '@/constants';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type BottomTabParamList = {
  [SCREENS.HOME]: undefined;
  [SCREENS.DEGEN_ARENA]:
    | NavigatorScreenParams<DegenArenaOnboardingStackParamList>
    | undefined;
  [SCREENS.SWAP_PLACEHOLDER]: undefined;
  [SCREENS.HISTORY]: undefined;
  [SCREENS.SETTINGS]: undefined;
};

export type AppStackParamList = {
  [SCREENS.WELCOME]: undefined;
  [SCREENS.LOGIN]: undefined;
  [SCREENS.VERIFY_EMAIL_OTP]: { email: string };
  [SCREENS.ROOT_STACK]: NavigatorScreenParams<RootStackParamList> | undefined;
};

export type RootStackParamList = {
  [SCREENS.ONBOARDING_STACK]:
    | NavigatorScreenParams<OnboardingStackParamList>
    | undefined;
  [SCREENS.DASHBOARD_STACK]:
    | NavigatorScreenParams<DashboardStackParamList>
    | undefined;
  [SCREENS.LOGIN]: undefined;
  [SCREENS.VERIFY_EMAIL_OTP]: { email: string };
};

export type OnboardingStackParamList = {
  [SCREENS.SETUP_MFA]: undefined;
  [SCREENS.SETUP_AUTHENTICATOR]: { id: string; secret: string; uri: string };
  [SCREENS.MFA_VERIFICATION]: { id: string };
  [SCREENS.SETUP_BIOMETRIC]: undefined;
  [SCREENS.MFA_STACK]: undefined;
  [SCREENS.DEPOSIT_STACK]:
    | NavigatorScreenParams<DepositStackParamList>
    | undefined;
};

export type DashboardStackParamList = {
  [SCREENS.BOTTOM_TAB]: NavigatorScreenParams<BottomTabParamList> | undefined;
  [SCREENS.DEPOSIT_STACK]:
    | NavigatorScreenParams<DepositStackParamList>
    | undefined;
  [SCREENS.ASSET_STACK]: NavigatorScreenParams<AssetStackParamList> | undefined;
  [SCREENS.SWAP_STACK]: NavigatorScreenParams<SwapStackParamList> | undefined;
  [SCREENS.WITHDRAW_STACK]:
    | NavigatorScreenParams<WithdrawStackParamList>
    | undefined;
  [SCREENS.FACTION_STACK]:
    | NavigatorScreenParams<DegenArenaFactionStackParamList>
    | undefined;

  // SETTINGS GROUP
  [SCREENS.WALLETS]: undefined;
  [SCREENS.ACCOUNT_DETAILS]: undefined;
  [SCREENS.SECURITY_STACK]:
    | NavigatorScreenParams<SecurityStackParamList>
    | undefined;
  [SCREENS.SECURITY]: undefined;
  [SCREENS.MFA_STACK]: NavigatorScreenParams<MfaStackParamList> | undefined;
  [SCREENS.SETUP_BIOMETRIC]: undefined;

  // MODALS
  [SCREENS.REFERRAL_CODE_MODAL]: undefined;
};

export type DepositStackParamList = {
  [SCREENS.FUNDING]: undefined;
  [SCREENS.DEPOSIT_TOKEN_SELECTION]: undefined;
  [SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT]: {
    apiSymbol: string;
    chainId: number | null;
  };
  [SCREENS.DEPOSIT_TOKEN_TRANSFER]: { apiSymbol: string };
  [SCREENS.DEPOSIT_TOKEN_SUCCESS]: {
    token: string;
    thumb: string;
    amount: string;
  };
  [SCREENS.SETUP_BIOMETRIC]: undefined;
};

export type AssetStackParamList = {
  [SCREENS.ASSET_SEARCH]: undefined;
  [SCREENS.ASSET_DETAILS]: {
    isShowCandleStickChart?: boolean;
    apiSymbol: string;
  };
};

export type SwapStackParamList = {
  [SCREENS.SWAP_TOKEN]: {
    outputToken?: string;
  };
  [SCREENS.SWAP_IN_PROGRESS]: undefined;
};

export type SecurityStackParamList = {
  [SCREENS.SECURITY]: undefined;
  [SCREENS.SETUP_BIOMETRIC]: undefined;
  [SCREENS.MFA_STACK]: NavigatorScreenParams<MfaStackParamList> | undefined;
};

export type WithdrawStackParamList = {
  [SCREENS.WITHDRAW_ASSET_SELECTION]: undefined;
  [SCREENS.WITHDRAW_DESTINATION]: {
    token: string;
  };
  [SCREENS.WITHDRAW_COMPLETE]: undefined;
  [SCREENS.WITHDRAW_IN_PROGRESS]: undefined;
};

export type DegenArenaOnboardingStackParamList = {
  [SCREENS.DEGEN_ARENA_WELCOME]: undefined;
  [SCREENS.DEGEN_ARENA_TERMS_CONDITIONS]: undefined;
  [SCREENS.DEGEN_ARENA_CREATE_USER]: undefined;
  [SCREENS.DEGEN_ARENA_REFERRAL_CODE]: undefined;
};

export type DegenArenaFactionStackParamList = {
  [SCREENS.DEGEN_ARENA_FACTION]: {
    factionId: string;
    factionName: string;
    image?: string;
    ranking: number;
    totalPoints: number;
    numberOfDegens: number;
    ownerXLink?: string;
  };
  [SCREENS.DEGEN_ARENA_FACTION_SEARCH]: undefined;
  [SCREENS.DEGEN_ARENA_FACTION_JOINED]: {
    factionName: string;
    image?: string;
    ranking: number;
    totalPoints: number;
    numberOfDegens: number;
    ownerXLink?: string;
  };
  [SCREENS.DEGEN_ARENA_CURRENT_FACTION]: undefined;
};

export type MfaStackParamList = {
  [SCREENS.SETUP_MFA]: undefined;
  [SCREENS.SETUP_AUTHENTICATOR]: { id: string; secret: string; uri: string };
  [SCREENS.MFA_VERIFICATION]: { id: string };
  [SCREENS.MFA_BACKUP]: undefined;
  [SCREENS.MFA_DEVICES]: undefined;
};

export type MfaStackScreenProps<Screen extends keyof MfaStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<MfaStackParamList, Screen>,
    CompositeScreenProps<
      NativeStackScreenProps<OnboardingStackParamList>,
      CompositeScreenProps<
        NativeStackScreenProps<OnboardingStackParamList>,
        NativeStackScreenProps<DashboardStackParamList>
      >
    >
  >;

// AppStack
export type AppStackScreenProps<Screen extends keyof AppStackParamList> =
  NativeStackScreenProps<AppStackParamList, Screen>;

// RootStack
export type RootStackScreenProps<Screen extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, Screen>;

// OnboardingStack
export type OnboardingStackScreenProps<
  Screen extends keyof OnboardingStackParamList,
> = NativeStackScreenProps<OnboardingStackParamList, Screen>;

// DepositStack
export type DepositStackScreenProps<
  Screen extends keyof DepositStackParamList,
> = CompositeScreenProps<
  NativeStackScreenProps<DepositStackParamList, Screen>,
  CompositeScreenProps<
    NativeStackScreenProps<OnboardingStackParamList>,
    CompositeScreenProps<
      NativeStackScreenProps<RootStackParamList>,
      NativeStackScreenProps<AppStackParamList>
    >
  >
>;

// AssetStack
export type AssetStackScreenProps<Screen extends keyof AssetStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<AssetStackParamList, Screen>,
    NativeStackScreenProps<DashboardStackParamList>
  >;

// SwapStack
export type SwapStackScreenProps<Screen extends keyof SwapStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<SwapStackParamList, Screen>,
    NativeStackScreenProps<DashboardStackParamList>
  >;

// SecurityStack
export type SecurityStackScreenProps<
  Screen extends keyof SecurityStackParamList,
> = CompositeScreenProps<
  NativeStackScreenProps<SecurityStackParamList, Screen>,
  NativeStackScreenProps<DashboardStackParamList>
>;

// WithdrawStack
export type WithdrawStackScreenProps<
  Screen extends keyof WithdrawStackParamList,
> = CompositeScreenProps<
  NativeStackScreenProps<WithdrawStackParamList, Screen>,
  NativeStackScreenProps<DashboardStackParamList>
>;

// DegenArenaStack
export type DegenArenaOnboardingStackScreenProps<
  Screen extends keyof DegenArenaOnboardingStackParamList,
> = CompositeScreenProps<
  NativeStackScreenProps<DegenArenaOnboardingStackParamList, Screen>,
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList>,
    NativeStackScreenProps<DashboardStackParamList>
  >
>;

// DegenArenaFactionStack
export type DegenArenaFactionStackScreenProps<
  Screen extends keyof DegenArenaFactionStackParamList,
> = CompositeScreenProps<
  NativeStackScreenProps<DegenArenaFactionStackParamList, Screen>,
  NativeStackScreenProps<DashboardStackParamList>
>;

// DashboardStack
export type DashboardStackScreenProps<
  Screen extends keyof DashboardStackParamList,
> = NativeStackScreenProps<DashboardStackParamList, Screen>;

export type BottomTabScreenNavigationProps<
  Screen extends keyof BottomTabParamList,
> = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, Screen>,
  NativeStackScreenProps<DashboardStackParamList>
>;
