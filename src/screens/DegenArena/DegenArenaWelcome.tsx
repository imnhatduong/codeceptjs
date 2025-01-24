import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import { Image, Stack, View, YStack } from 'tamagui';
import { StyleSheet } from 'react-native';
import { ImageBackground as EImageBackground } from 'expo-image';
import { LinearGradient } from 'tamagui/linear-gradient';

// Constants
import { SCREENS } from '@/constants';

// Components
import { MainLayout } from '@/layouts';
import { DegenArenaWelcomeDescriptionIcon } from '@/icons';

// Interfaces
import { DegenArenaOnboardingStackScreenProps } from '@/interfaces';

// Utils
import { SCREEN_HEIGHT } from '@/utils';
import { Volume2, VolumeOff } from '@tamagui/lucide-icons';
import { useState } from 'react';
import { audioManager } from '@/configs';
import { useAuthStore } from '@/stores';

type DegenArenaWelcomeScreenProps = DegenArenaOnboardingStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_WELCOME
>;

const videoSource = require('@/assets/videos/degen-arena-music.mp4');

export const DegenArenaWelcomeScreen = ({
  navigation,
}: DegenArenaWelcomeScreenProps) => {
  const insets = useSafeAreaInsets();
  const player = useVideoPlayer(videoSource, playerOptions => {
    playerOptions.loop = true;
    playerOptions.play();
  });
  const [isAudioPlaying, setIsAudioPlaying] = useState(
    audioManager.isTrackPlaying(),
  );
  const setIsOnboardingDegenArena = useAuthStore(
    state => state.setIsOnboardingDegenArena,
  );

  const handleTogglePlayPause = async () => {
    await audioManager.togglePlayPause();
    setIsAudioPlaying(!isAudioPlaying);
  };

  const handleNavigate = () => {
    setIsOnboardingDegenArena(true);
    navigation.navigate(SCREENS.DEGEN_ARENA_TERMS_CONDITIONS);
    audioManager.loadAndPlay(require('@/assets/audios/onboarding-theme.mp3'));
  };

  return (
    <MainLayout
      contentContainerStyle={{
        height: SCREEN_HEIGHT - 300,
        pt: '$0',
        pb: '$0',
        pos: 'relative',
      }}>
      <EImageBackground
        source={require('@/assets/images/arena-art.webp')}
        style={StyleSheet.absoluteFillObject}
      />
      <LinearGradient
        position="absolute"
        width="$full"
        height="$full"
        colors={['#ffffff10', '#000000E6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />
      <View position="absolute" width="$full" height="$full" opacity={0.4}>
        <VideoView
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            height: '100%',
          }}
          contentFit="cover"
          player={player}
          allowsFullscreen
          allowsPictureInPicture
          nativeControls={false}
        />
      </View>
      <YStack
        pb={insets.bottom + 24}
        px="$6"
        flex={1}
        justifyContent="center"
        alignItems="center"
        onPress={handleNavigate}>
        <Stack position="relative" justifyContent="center" alignItems="center">
          <Image source={require('@/assets/images/swords.png')} />
          <YStack
            position="absolute"
            flex={1}
            justifyContent="center"
            alignItems="center">
            <Image source={require('@/assets/images/app-name.png')} />
            <Image source={require('@/assets/images/arena-name.png')} />
          </YStack>
        </Stack>

        <DegenArenaWelcomeDescriptionIcon />
      </YStack>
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
