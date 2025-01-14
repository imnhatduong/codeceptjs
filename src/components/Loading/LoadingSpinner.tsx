import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';
import { Circle } from 'tamagui';

interface Props {
  size?: number; // Diameter of the spinner
  color?: string; // Color of the spinner
}

export const LoadingSpinner: React.FC<Props> = ({
  size = 32,
  color = 'white',
}) => {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spinAnimation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      {
        iterations: -1, // loop indefinitely
      },
    );
    spinAnimation.start();

    return () => spinAnimation.stop(); // Cleanup animation on unmount
  }, [rotation]);

  const spin = rotation.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ['0deg', '90deg', '180deg', '270deg', '360deg'],
  });

  return (
    <Circle w={size} h={size} position="absolute">
      <Animated.View
        style={[
          styles.progress,
          { borderTopColor: color },
          {
            // Transforms 0 -> 360 to '0deg' -> '360deg'
            transform: [
              {
                rotateZ: spin,
              },
            ],
          },
        ]}
      />
    </Circle>
  );
};

const styles = StyleSheet.create({
  progress: {
    width: '100%',
    height: '100%',
    borderRadius: 32 / 2,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderWidth: 2,
    position: 'absolute',
  },
});
