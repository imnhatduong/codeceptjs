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
    <Stack.Navigator>
      <Stack.Screen
        name={SCREENS.SETUP_MFA}
        component={SetupMFAScreen}
        options={{
          headerShown: true,
          header: props => (
            <DashboardHeader
              {...props}
              title="Security"
              headerStyle={{ bg: '$green60' }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.MFA_DEVICES}
        component={MFADevicesScreen}
        options={{
          headerShown: true,
          header: props => (
            <DashboardHeader
              {...props}
              title="Security"
              onGoBack={() => {
                props.navigation.replace(SCREENS.SECURITY);
              }}
              headerStyle={{ bg: '$green60' }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.SETUP_AUTHENTICATOR}
        component={SetupAuthenticatorScreen}
        options={{
          headerShown: true,
          header: props => (
            <DashboardHeader
              {...props}
              title="Security"
              headerStyle={{ bg: '$green60' }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.MFA_VERIFICATION}
        component={MFAVerificationScreen}
        options={{
          headerShown: true,
          header: props => (
            <DashboardHeader
              {...props}
              title="Security"
              headerStyle={{ bg: '$green60' }}
            />
          ),
        }}
      />
    </Stack.Navigator>
  );
};
