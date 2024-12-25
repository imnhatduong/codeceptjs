import { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
} from 'react-native-reanimated';
import { XStack } from 'tamagui';

const AnimatedStack = Animated.createAnimatedComponent(XStack);

export const InputSelection = () => {
  const fadeAnimation = useSharedValue(1);

  useEffect(() => {
    fadeAnimation.value = withRepeat(
      withTiming(0, { duration: 500 }),
      Infinity,
      true,
    );
  }, [fadeAnimation]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: fadeAnimation.value,
  }));

  return (
    /** The blinking cursor */
    <AnimatedStack
      style={animatedStyle}
      width="$0.5"
      height="$1/2"
      backgroundColor="$white10"
      transform={[{ translateX: -5 }]}
    />
  );
};
