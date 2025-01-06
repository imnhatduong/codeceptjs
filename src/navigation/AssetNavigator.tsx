import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AssetStackParamList } from '@/interfaces';

// Screens
import { HeaderBase } from '@/components';
import { AssetSearchScreen } from '@/screens';

const Stack = createNativeStackNavigator<AssetStackParamList>();

export const AssetNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SCREENS.ASSET_SEARCH}
        component={AssetSearchScreen}
        options={{ headerShown: true, header: HeaderBase }}
      />
    </Stack.Navigator>
  );
};
