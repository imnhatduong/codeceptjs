import { Stack, View } from 'tamagui';
import { SCREEN_HEIGHT } from '@/utils';
import { Volume2, VolumeOff } from '@tamagui/lucide-icons';
import { ReactNode, useState } from 'react';
import { audioManager } from '@/configs';

interface DegenArenaSoundWrapperProps {
  isPlaying?: boolean;
  children: ReactNode;
}

export const DegenArenaSoundWrapper = ({
  isPlaying,
  children,
}: DegenArenaSoundWrapperProps) => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(
    isPlaying ?? audioManager.isTrackPlaying(),
  );

  const handleTogglePlayPause = async () => {
    await audioManager.togglePlayPause();
    setIsAudioPlaying(prevState => !prevState);
  };

  return (
    <>
      <View flex={1}>{children}</View>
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
    </>
  );
};
