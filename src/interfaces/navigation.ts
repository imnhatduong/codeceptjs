import { SCREENS } from '@/constants';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AppStackParamList = {
  [SCREENS.WELCOME]: undefined;
  [SCREENS.LOGIN]: undefined;
  [SCREENS.HOME]: undefined;
  [SCREENS.REGISTER]: undefined;
  [SCREENS.SETUP_MFA]: undefined;
  [SCREENS.SETUP_AUTHENTICATOR]: undefined;
};

// AppStack
export type AppStackScreenProps<Screen extends keyof AppStackParamList> =
  NativeStackScreenProps<AppStackParamList, Screen>;
