import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { ImageBackground as EImageBackground } from 'expo-image';
import { GetProps, Stack, View } from 'tamagui';
import { SCREEN_HEIGHT } from '@/utils';
import { MainLayout } from './MainLayout';
import { LinearGradient } from 'tamagui/linear-gradient';
import { Volume2, VolumeOff } from '@tamagui/lucide-icons';
import { useState } from 'react';
import { audioManager } from '@/configs';

type DegenArenaLayoutProps = GetProps<typeof MainLayout> & {
  hasBlurBackground?: boolean;
};

export const DegenArenaLayout = ({
  children,
  hasBlurBackground = true,
  ...props
}: DegenArenaLayoutProps) => {
  const insets = useSafeAreaInsets();
  const [isAudioPlaying, setIsAudioPlaying] = useState(
    audioManager.isTrackPlaying(),
  );

  const handleTogglePlayPause = async () => {
    await audioManager.togglePlayPause();
    setIsAudioPlaying(!isAudioPlaying);
  };

  return (
    <MainLayout
      contentContainerStyle={{
        height: SCREEN_HEIGHT - 300,
        pt: '$0',
        pb: '$0',
        pos: 'relative',
      }}
      {...props}>
      <EImageBackground
        source={require('@/assets/images/arena-art.webp')}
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

      <Stack
        position="absolute"
        bottom={SCREEN_HEIGHT * (15 / 100)}
        right="$6"
        p="$2"
        br="$full"
        bw="$px"
        borderColor="#FFFFFF26"
        bg="#3F4D59"
        onPress={handleTogglePlayPause}>
        {isAudioPlaying ? <Volume2 size={24} /> : <VolumeOff size={24} />}
      </Stack>
    </MainLayout>
  );
};
