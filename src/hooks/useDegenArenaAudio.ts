import { useState, useEffect } from 'react';
import { audioManager } from '@/configs';

export const useDegenArenaAudio = (track: any) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<any>(null);

  useEffect(() => {
    const playTrack = async () => {
      if (audioManager.getCurrentTrack() !== track) {
        await audioManager.loadAndPlay(track);
      }
      setIsPlaying(audioManager.isTrackPlaying());
      setCurrentTrack(audioManager.getCurrentTrack());
    };

    playTrack();

    return () => {
      // Do not stop playback on unmount if it's the same track
      if (audioManager.getCurrentTrack() !== track) {
        audioManager.stop();
      }
    };
  }, [track]);

  const togglePlayPause = async () => {
    await audioManager.togglePlayPause();
    setIsPlaying(audioManager.isTrackPlaying());
  };

  return { isPlaying, togglePlayPause, currentTrack };
};
