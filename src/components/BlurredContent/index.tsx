import { Stack, styled, createStyledContext, GetProps } from 'tamagui';
import { BlurView } from '@react-native-community/blur';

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
  children?: React.ReactNode;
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
  ...stackProps
}: BlurContentProps) => {
  const blurConfig = getBlurConfig(intensity);

  return (
    <BlurContainer {...stackProps}>
      <Stack
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        overflow="hidden">
        <BlurView
          style={{ flex: 1, opacity: 0.5 }}
          blurAmount={blurConfig.blurAmount}
          blurType={blurConfig.blurType}
          reducedTransparencyFallbackColor="white"
        />
      </Stack>
      <Stack zIndex={1}>{children}</Stack>
    </BlurContainer>
  );
};
