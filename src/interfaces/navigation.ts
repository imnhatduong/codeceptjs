import { SCREENS } from '@/constants';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type BottomTabParamList = {
  [SCREENS.HOME]: undefined;
  [SCREENS.DEGEN_ARENA]: undefined;
  [SCREENS.SWAP_PLACEHOLDER]: undefined;
  [SCREENS.HISTORY]: undefined;
  [SCREENS.SETTINGS]: undefined;
};

export type AppStackParamList = {
  [SCREENS.WELCOME]: undefined;
  [SCREENS.LOGIN]: undefined;
  [SCREENS.REGISTER]: undefined;
  [SCREENS.VERIFY_EMAIL_OTP]: { email: string };
  [SCREENS.SETUP_MFA]: undefined;
  [SCREENS.SETUP_AUTHENTICATOR]: { id: string; secret: string; uri: string };
  [SCREENS.MFA_VERIFICATION]: { id: string };
  [SCREENS.DEPOSIT_TOKEN_SELECTION]: undefined;
  [SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT]: { apiSymbol: string };
  [SCREENS.DEPOSIT_TOKEN_TRANSFER]: { apiSymbol: string };
  [SCREENS.DEPOSIT_TOKEN_SUCCESS]: undefined;
  [SCREENS.SETUP_BIOMETRIC]: undefined;
  [SCREENS.ROOT]: NavigatorScreenParams<BottomTabParamList>;
  [SCREENS.SWAP]: undefined;
  [SCREENS.HOME]: undefined;
};

// AppStack
export type AppStackScreenProps<Screen extends keyof AppStackParamList> =
  NativeStackScreenProps<AppStackParamList, Screen>;

export type BottomTabScreenNavigationProps<
  Screen extends keyof BottomTabParamList,
> = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, Screen>,
  NativeStackScreenProps<AppStackParamList>
>;
