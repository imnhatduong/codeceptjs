import { ReactNode } from 'react';
import { Stack, styled, createStyledContext, GetProps, View } from 'tamagui';
import { BlurView } from '@react-native-community/blur';
import { StyleSheet } from 'react-native';
import Svg, { Filter, Rect, FeGaussianBlur } from 'react-native-svg';
import { isIOS } from '@/utils';

const BlurContext = createStyledContext({
  intensity: 'medium' as 'light' | 'medium' | 'heavy' | 'dark',
});

const BlurContainer = styled(Stack, {
  name: 'BlurContainer',
  context: BlurContext,

  backgroundColor: 'transparent',
  overflow: 'hidden',
  position: 'relative',
});

interface BlurContentProps extends GetProps<typeof BlurContainer> {
  children?: ReactNode;
  opacityBlur?: number;
  intensity?: 'base' | 'light' | 'medium' | 'heavy' | 'dark';
}

const getBlurConfig = (intensity: BlurContentProps['intensity'] = 'medium') => {
  const configs = {
    base: {
      blurAmount: 6,
      blurType: 'light',
    },
    light: {
      blurAmount: 15,
      blurType: 'light',
    },
    medium: {
      blurAmount: 20,
      blurType: 'light',
    },
    heavy: {
      blurAmount: 30,
      blurType: 'light',
    },
    dark: {
      blurAmount: 20,
      blurType: 'dark',
    },
  } as const;

  return configs[intensity];
};

export const BlurredContent = ({
  children,
  intensity = 'medium',
  opacityBlur = 0.5,
  ...stackProps
}: BlurContentProps) => {
  const blurConfig = getBlurConfig(intensity);

  return (
    <BlurContainer {...stackProps}>
      {isIOS ? (
        <BlurView
          style={[
            StyleSheet.absoluteFillObject,
            {
              opacity: 0.7,
            },
          ]}
          blurAmount={blurConfig.blurAmount}
          blurType={blurConfig.blurType}
          reducedTransparencyFallbackColor="white"
        />
      ) : (
        <View style={StyleSheet.absoluteFillObject}>
          <Svg height="100%" width="100%">
            <Filter id="blurFilter">
              <FeGaussianBlur in="SourceGraphic" stdDeviation="5" />
            </Filter>

            <Rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              opacity={opacityBlur}
              fill="rgba(0, 0, 0, 0.8)"
              filter="url(#blurFilter)"
            />
          </Svg>
        </View>
      )}

      <Stack zIndex={1}>{children}</Stack>
    </BlurContainer>
  );
};
