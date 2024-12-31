import { SCREENS } from '@/constants';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AppStackParamList = {
  [SCREENS.WELCOME]: undefined;
  [SCREENS.LOGIN]: undefined;
  [SCREENS.HOME]: undefined;
  [SCREENS.REGISTER]: undefined;
  [SCREENS.VERIFY_EMAIL_OTP]: { email: string; verificationUUID: string };
  [SCREENS.SETUP_MFA]: undefined;
  [SCREENS.SETUP_AUTHENTICATOR]: { id: string; secret: string; uri: string };
  [SCREENS.MFA_VERIFICATION]: { id: string };
  [SCREENS.DEPOSIT_TOKEN_SELECTION]: undefined;
  [SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT]: { apiSymbol: string };
  [SCREENS.DEPOSIT_TOKEN_TRANSFER]: { apiSymbol: string };
  [SCREENS.DEPOSIT_TOKEN_SUCCESS]: undefined;
  [SCREENS.SETUP_BIOMETRIC]: undefined;
};

// AppStack
export type AppStackScreenProps<Screen extends keyof AppStackParamList> =
  NativeStackScreenProps<AppStackParamList, Screen>;
