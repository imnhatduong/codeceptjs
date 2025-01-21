import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AssetStackParamList } from '@/interfaces';

// Screens
import { DashboardHeader } from '@/components';
import { AssetDetailHeader } from '@/screens/Asset/AssetDetails/AssetDetailHeader';
import { AssetDetailsScreen, AssetSearchScreen } from '@/screens';

const Stack = createNativeStackNavigator<AssetStackParamList>();

export const AssetNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SCREENS.ASSET_SEARCH}
        component={AssetSearchScreen}
        options={{
          headerShown: true,
          header: props => (
            <DashboardHeader
              {...props}
              hasBack={false}
              hasCloseIcon
              title="Explore"
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.ASSET_DETAILS}
        component={AssetDetailsScreen}
        options={{ headerShown: true, header: AssetDetailHeader }}
      />
    </Stack.Navigator>
  );
};
