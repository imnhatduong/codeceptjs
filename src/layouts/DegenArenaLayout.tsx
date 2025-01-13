import { ImageBackground } from 'react-native';
import { GetProps } from 'tamagui';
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
}: DegenArenaLayoutProps) => (
  <MainLayout
    contentContainerStyle={{
      height: SCREEN_HEIGHT - 300,
      pt: '$0',
      pb: '$0',
    }}
    {...props}>
    <ImageBackground
      resizeMode="cover"
      source={require('@/assets/images/degen-arena-bg.png')}
      style={{
        flex: 1,
        width: '100%',
        position: 'relative',
      }}>
      {hasBlurBackground ? (
        <LinearGradient w="$full" flex={1} colors={['#000000B2', '#000000E5']}>
          {children}
        </LinearGradient>
      ) : (
        children
      )}
    </ImageBackground>
  </MainLayout>
);
