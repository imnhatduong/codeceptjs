import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ImageBackground, StyleSheet } from 'react-native';
import { GetProps, View } from 'tamagui';
import { SCREEN_HEIGHT } from '@/utils';
import { MainLayout } from './MainLayout';
import { LinearGradient } from 'tamagui/linear-gradient';

type DegenArenaLayoutProps = GetProps<typeof MainLayout> & {
  hasBlurBackground?: boolean;
};

export const DegenArenaLayout = ({
  children,
  hasBlurBackground = true,
  ...props
}: DegenArenaLayoutProps) => {
  const insets = useSafeAreaInsets();

  return (
    <MainLayout
      contentContainerStyle={{
        height: SCREEN_HEIGHT - 300,
        pt: '$0',
        pb: '$0',
        pos: 'relative',
      }}
      {...props}>
      <ImageBackground
        resizeMode="cover"
        source={require('@/assets/images/degen-arena-bg.png')}
        style={StyleSheet.absoluteFillObject}
      />

      {hasBlurBackground ? (
        <LinearGradient w="$full" flex={1} colors={['#000000B2', '#000000E5']}>
          <View flex={1} pt={insets.top + 72}>
            {children}
          </View>
        </LinearGradient>
      ) : (
        <View flex={1} pt={insets.top + 72}>
          {children}
        </View>
      )}
    </MainLayout>
  );
};
