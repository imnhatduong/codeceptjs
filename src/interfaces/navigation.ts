import { SCREENS } from '@/constants';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AppStackParamList = {
  [SCREENS.WELCOME]: undefined;
  [SCREENS.LOGIN]: undefined;
  [SCREENS.HOME]: undefined;
  [SCREENS.REGISTER]: undefined;
  [SCREENS.VERIFY_EMAIL_OTP]: { email: string };
  [SCREENS.SETUP_MFA]: undefined;
  [SCREENS.SETUP_AUTHENTICATOR]: undefined;
  [SCREENS.MFA_VERIFICATION]: undefined;
  [SCREENS.DEPOSIT]: undefined;
};

// AppStack
export type AppStackScreenProps<Screen extends keyof AppStackParamList> =
  NativeStackScreenProps<AppStackParamList, Screen>;
