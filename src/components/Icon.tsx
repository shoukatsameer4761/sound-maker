import React from 'react';
import Svg, { Path, Circle, Ellipse, Rect, Polygon } from 'react-native-svg';
import { theme } from '../constants/theme';

export type IconName =
  | 'sound' | 'mute' | 'play' | 'back' | 'check' | 'palette' | 'eye' | 'wink' | 'glasses' | 'sparkle-eye' | 'heart-eye'
  | 'smile' | 'surprise' | 'tongue' | 'grin' | 'fang' | 'horns' | 'hat' | 'crown' | 'flower' | 'star'
  | 'hands' | 'clap' | 'muscle' | 'wings' | 'wand' | 'dice' | 'edit' | 'planet' | 'trees' | 'cloud' | 'sparkles'
  | 'dance' | 'stop' | 'refresh' | 'landscape' | 'leaf' | 'balloon';

const line: Record<IconName, string> = {
  sound: 'M4 10v4h4l5 4V6l-5 4H4Zm12.5-2a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14',
  mute: 'M4 10v4h4l5 4V6l-5 4H4Zm11 0 6 6m0-6-6 6',
  play: 'm8 5 12 7-12 7z', back: 'm15 5-7 7 7 7M8 12h12', check: 'm4 12 5 5L20 6',
  palette: 'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 0-4h-1a1.5 1.5 0 0 1 0-3h2a6 6 0 0 0-2-11Z',
  eye: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  wink: 'M3 12s3-6 9-6c4 0 7 2 9 4M14 15q2 2 4-1M8 12a2 2 0 1 0 4 0',
  glasses: 'M2 10h4l2 2h8l2-2h4M4 11v4a3 3 0 0 0 6 0v-1m4 0v1a3 3 0 0 0 6 0v-4',
  'sparkle-eye': 'M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6Zm9-3v6m-3-3h6',
  'heart-eye': 'M2 12s3-6 10-6 10 6 10 6-3 6-10 6S2 12 2 12Zm7-1c-2-3 2-4 3-2 1-2 5-1 3 2l-3 3Z',
  smile: 'M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0Zm4 2q4 5 8 0M9 9h.01M15 9h.01',
  surprise: 'M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0ZM9 9h.01M15 9h.01M12 13a2 3 0 1 0 0 6 2 3 0 0 0 0-6Z',
  tongue: 'M4 12a8 8 0 1 0 16 0M9 9h.01M15 9h.01M8 14q4 3 8 0v2a4 4 0 0 1-8 0Z',
  grin: 'M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0ZM8 14h8l-1 3H9Z M9 9h.01M15 9h.01',
  fang: 'M4 12a8 8 0 1 0 16 0M8 14h8l-2 3-2-3-2 3Z M9 9h.01M15 9h.01',
  horns: 'M4 19V8l5 5 3-9 3 9 5-5v11Z', hat: 'M3 17h18M5 17l2-8h10l2 8M8 9l4-6 4 6',
  crown: 'M3 18 4 9l5 4 3-9 3 9 5-4 1 9Z M4 21h16',
  flower: 'M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10C7 5 10 2 12 7c2-5 5-2 0 3Zm2 2c5-5 8-2 3 0 5 2 2 5-3 0Zm-2 2c5 5 2 8 0 3-2 5-5 2 0-3Zm-2-2c-5 5-8 2-3 0-5-2-2-5 3 0Z',
  star: 'm12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z',
  hands: 'M7 12V5a2 2 0 0 1 4 0v6-8a2 2 0 0 1 4 0v8-6a2 2 0 0 1 4 0v9c0 5-3 8-8 8-3 0-5-2-7-5l-2-3a2 2 0 0 1 3-2Z',
  clap: 'M5 12 8 5a2 2 0 0 1 4 2l-2 5 4-9a2 2 0 0 1 4 2l-3 8 2-4a2 2 0 0 1 4 2l-3 7c-1 3-4 4-7 3l-5-2-2-4Z',
  muscle: 'M4 14c2-1 3-3 3-6l3 1 2 4 3-2 2 2 3-1c1 5-2 9-8 9H8c-3 0-5-3-4-7ZM7 8l2-4 4 1 1 4',
  wings: 'M12 12C8 4 3 4 3 8c0 3 3 5 7 6-5 0-7 3-5 5 2 2 5 0 7-3 2 3 5 5 7 3 2-2 0-5-5-5 4-1 7-3 7-6 0-4-5-4-9 4Z',
  wand: 'm5 19 11-11m0-4v4m-2-2h4m-7-4v3m-2-1h4m7 10v3m-2-1h4',
  dice: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01',
  edit: 'm4 16-.8 4.8L8 20l11-11-4-4L4 16Zm9-9 4 4M4 5h7',
  planet: 'M12 12m-6 0a6 6 0 1 0 12 0 6 6 0 1 0-12 0M2 15c2 3 8 4 14 2s9-5 6-7-8-1-12 1',
  trees: 'M5 20V9l5 6H8l4 5M14 20l4-8h-3l4-8 4 8h-3l3 8Z',
  cloud: 'M6 18a4 4 0 1 1 1-8 5 5 0 0 1 10-1 4.5 4.5 0 1 1 1 9Z',
  sparkles: 'm12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5ZM19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7ZM5 3l.6 1.4L7 5l-1.4.6L5 7l-.6-1.4L3 5l1.4-.6Z',
  dance: 'M14 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM10 21l2-6-3-3 2-4 5 2 3 4-2 1-3-3-1 3 3 2-1 5h-2l-1-4-2 3ZM8 10l-3 2-2-1 4-4Z',
  stop: 'M6 6h12v12H6Z',
  refresh: 'M20 7v5h-5M4 17v-5h5m-4-3a8 8 0 0 1 13-2l2 2M4 15l2 2a8 8 0 0 0 13-2',
  landscape: 'M3 19V6h18v13ZM4 17l5-6 3 3 3-5 5 8ZM7 9h.01',
  leaf: 'M20 4C9 4 4 7 4 14a6 6 0 0 0 6 6c7 0 10-5 10-16ZM5 19l9-9',
  balloon: 'M12 3a6 7 0 0 0-6 7c0 4 3 6 6 8 3-2 6-4 6-8a6 7 0 0 0-6-7Zm0 15v3l-2 2',
};

export function Icon({ name, size = 24, color = theme.colors.navy, strokeWidth = 2.4 }: { name: IconName; size?: number; color?: string; strokeWidth?: number }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
    <Path d={line[name]} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>;
}
