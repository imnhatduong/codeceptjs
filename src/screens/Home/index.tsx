import { StyleSheet, View, Text } from 'react-native';
import { LineChart } from 'react-native-wagmi-charts';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { BottomTabScreenNavigationProps } from '@/interfaces';

type HomeScreenProps = BottomTabScreenNavigationProps<typeof SCREENS.HOME>;

const data = [
  {
    timestamp: 1625945400000,
    value: 33575.25,
  },
  {
    timestamp: 1625946300000,
    value: 33545.25,
  },
  {
    timestamp: 1625947200000,
    value: 33510.25,
  },
  {
    timestamp: 1625948100000,
    value: 33215.25,
  },
];

export const HomeScreen = ({ navigation: _navigation }: HomeScreenProps) => {
  return (
    <View style={styles.container}>
      <Text>Home screen</Text>
      <LineChart.Provider data={data}>
        <LineChart>
          <LineChart.Path />
        </LineChart>
      </LineChart.Provider>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignContent: 'stretch',
    gap: 40,
    padding: 20,
  },
});
