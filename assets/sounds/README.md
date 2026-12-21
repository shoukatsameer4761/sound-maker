# Adding Monster Maker sound effects

Use short, licensed MP3 sound effects. Keep them offline in this folder and name them exactly:

- `tap.mp3` — a soft click/pop for buttons and the sound toggle.
- `giggle.mp3` — a short laugh for one monster reaction.
- `boing.mp3` — a soft spring sound for the other monster reaction.

Then open [`src/utils/soundManager.ts`](../../src/utils/soundManager.ts) and uncomment the matching `require` lines in the `sounds` object:

```ts
const sounds: Partial<Record<SoundName, number>> = {
  tap: require('../../assets/sounds/tap.mp3'),
  giggle: require('../../assets/sounds/giggle.mp3'),
  boing: require('../../assets/sounds/boing.mp3'),
};
```

You can add them one at a time. Leave any line commented until its file exists; Metro requires every referenced file at bundle time. Restart Expo after adding assets (`npx expo start -c`). Button taps use `tap.mp3`; tapping the monster chooses `giggle.mp3` or `boing.mp3`. The in-game sound button mutes and unmutes all effects. Audio plays in silent mode at a reduced system footprint and mixes with other short effects; no microphone or background-playback permission is needed.

Use audio you created or have permission to distribute, especially for a kids' app. Aim for effects under two seconds and normalize them so none is unexpectedly loud.
