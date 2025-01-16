import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { MfaStackParamList } from '@/interfaces';

// Screens
import {
  MFAVerificationScreen,
  SetupAuthenticatorScreen,
  SetupMFAScreen,
} from '@/screens';
import { MFADevicesScreen } from '@/screens/Security/MFADevices';
import { DashboardHeader } from '@/components';

const Stack = createNativeStackNavigator<MfaStackParamList>();

export const MfaNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        header: props => <DashboardHeader {...props} title="Security" />,
      }}>
      <Stack.Screen name={SCREENS.SETUP_MFA} component={SetupMFAScreen} />
      <Stack.Screen name={SCREENS.MFA_DEVICES} component={MFADevicesScreen} />
      <Stack.Screen
        name={SCREENS.SETUP_AUTHENTICATOR}
        component={SetupAuthenticatorScreen}
      />
      <Stack.Screen
        name={SCREENS.MFA_VERIFICATION}
        component={MFAVerificationScreen}
      />
    </Stack.Navigator>
  );
};
