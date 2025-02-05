import { Audio } from 'expo-av';

class AudioManager {
  private sound: Audio.Sound | null = null;
  private isPlaying: boolean = false;
  private currentTrack: any = null;

  async loadAndPlay(track: any) {
    if (this.currentTrack === track) {
      // If the track is already playing, ensure it stays playing
      if (!this.isPlaying && this.sound) {
        await this.sound.playAsync();
        this.isPlaying = true;
      }
      return;
    }

    // Stop and unload any previous track
    if (this.sound) {
      await this.sound.stopAsync();
      await this.sound.unloadAsync();
    }

    // Load and play the new track
    const { sound } = await Audio.Sound.createAsync(track, {
      shouldPlay: true,
    });
    this.sound = sound;
    this.currentTrack = track;
    this.isPlaying = true;

    // Listen for track completion
    sound.setOnPlaybackStatusUpdate(status => {
      if (status.isLoaded) {
        this.isPlaying = status.isPlaying;
        if (status.didJustFinish) {
          this.isPlaying = false;
        }
      }
    });
  }

  async togglePlayPause() {
    if (!this.sound) return;

    const status = await this.sound.getStatusAsync();
    if (!status.isLoaded) {
      // Reload the sound if it's not loaded
      await this.loadAndPlay(this.currentTrack);
      return;
    }

    if (this.isPlaying) {
      await this.sound.pauseAsync();
    } else {
      await this.sound.playAsync();
    }
    this.isPlaying = !this.isPlaying;
  }

  async stop() {
    if (this.sound) {
      await this.sound.stopAsync();
      this.sound = null;
      this.isPlaying = false;
      this.currentTrack = null;
    }
  }

  isTrackPlaying() {
    return this.isPlaying;
  }

  getCurrentTrack() {
    return this.currentTrack;
  }
}

export const audioManager = new AudioManager();
