import { createAudioPlayer, AudioPlayer, setAudioModeAsync } from 'expo-audio';

export type SoundName = 'tap' | 'giggle' | 'boing';
const sounds: Partial<Record<SoundName, number>> = {
  tap: require('../../assets/sounds/tap.mp3'),
  giggle: require('../../assets/sounds/giggle.mp3'),
  boing: require('../../assets/sounds/boing.mp3'),
};
const players = new Map<string, AudioPlayer>();
const queues = new Map<string, Promise<void>>();
let muted = false;
let audioModeReady: Promise<void> | null = null;
export const soundManager = {
  setMuted(value: boolean) {
    muted = value;
    players.forEach(player => { player.muted = value; });
  },
  play(key: SoundName): Promise<void> {
    if (muted || !sounds[key]) return Promise.resolve();
    const previous = queues.get(key) ?? Promise.resolve();
    const next = previous.catch(() => undefined).then(async () => {
      if (muted) return;
      try {
        audioModeReady ??= setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' });
        await audioModeReady;
        let player = players.get(key);
        if (!player) {
          player = createAudioPlayer(sounds[key]!);
          player.muted = muted;
          players.set(key, player);
        }
        if (player.isLoaded) await player.seekTo(0);
        if (!muted) player.play();
      } catch (error) {
        audioModeReady = null;
        if (__DEV__) console.warn(`[soundManager] Could not play "${key}". Check the local MP3 and device audio settings.`, error);
      }
    });
    queues.set(key, next);
    return next;
  },
  dispose() {
    players.forEach(player => player.remove());
    players.clear();
    queues.clear();
    audioModeReady = null;
  },
};
