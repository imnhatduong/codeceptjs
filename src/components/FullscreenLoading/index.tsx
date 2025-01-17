import { Spinner, View } from 'tamagui';
import { StyleSheet } from 'react-native';

export const FullscreenLoading = () => {
  return (
    <View
      zIndex={1_000_000}
      style={StyleSheet.absoluteFillObject}
      bg="$backgroundOverlay"
      alignItems="center"
      justifyContent="center">
      <Spinner size="large" />
    </View>
  );
};
