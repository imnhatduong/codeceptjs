import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import { Image, Spinner, Stack, View, YStack } from 'tamagui';
import { ImageBackground, StyleSheet } from 'react-native';
import { LinearGradient } from 'tamagui/linear-gradient';

// Constants
import { SCREENS } from '@/constants';

// Components
import { MainLayout } from '@/layouts';
import { DegenArenaWelcomeDescriptionIcon } from '@/icons';
import { useSuspenseIsUserEnrolledInArena } from '@/apis/points';

// Interfaces
import { DegenArenaStackScreenProps } from '@/interfaces';

// Utils
import { SCREEN_HEIGHT } from '@/utils';
import { Volume2, VolumeOff } from '@tamagui/lucide-icons';
import { useDegenArenaAudio } from '@/hooks';

type DegenArenaWelcomeScreenProps = DegenArenaStackScreenProps<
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

  const { data: isUserEnrolledInArena, isLoading: isEnrolledLoading } =
    useSuspenseIsUserEnrolledInArena();

  const { isPlaying, togglePlayPause } = useDegenArenaAudio(
    require('@/assets/audios/landing-theme.mp3'),
  );

  const handleNavigate = () => {
    if (isEnrolledLoading) return;

    navigation.replace(
      isUserEnrolledInArena
        ? SCREENS.DEGEN_ARENA_DASHBOARD
        : SCREENS.DEGEN_ARENA_TERMS_CONDITIONS,
    );
  };

  return (
    <MainLayout
      contentContainerStyle={{
        height: SCREEN_HEIGHT - 300,
        pt: '$0',
        pb: '$0',
        pos: 'relative',
      }}>
      <ImageBackground
        resizeMode="cover"
        source={require('@/assets/images/degen-arena-bg.png')}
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
      <View position="absolute" width="$full" height="$full" opacity={0.3}>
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

        {isEnrolledLoading ? <Spinner /> : <DegenArenaWelcomeDescriptionIcon />}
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
        onPress={togglePlayPause}>
        {isPlaying ? <Volume2 size={24} /> : <VolumeOff size={24} />}
      </Stack>
    </MainLayout>
  );
};
