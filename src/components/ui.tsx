import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { useGame } from '../context/GameContext';
import { theme } from '../constants/theme';
import * as Haptics from 'expo-haptics';
import { Icon, IconName } from './Icon';
import { soundManager } from '../utils/soundManager';

export function SoundButton() {
  const { muted, toggleMuted } = useGame();
  return <Pressable accessibilityRole="button" accessibilityLabel={muted ? 'Turn sound on' : 'Turn sound off'} onPress={() => { toggleMuted(); void Haptics.selectionAsync(); void soundManager.play('tap'); }} style={styles.sound}><Icon name={muted ? 'mute' : 'sound'} size={29}/></Pressable>;
}
export function Button({ label, icon, onPress, color = theme.colors.mint, compact = false }: { label: string; icon?: IconName; onPress: () => void; color?: string; compact?: boolean }) {
  return <Pressable accessibilityRole="button" onPress={() => { void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); void soundManager.play('tap'); onPress(); }} style={({ pressed }) => [styles.button, { backgroundColor: color, minHeight: compact ? 64 : 76, transform: [{ scale: pressed ? 0.96 : 1 }] }]}><View style={styles.buttonContents}>{icon && <Icon name={icon} size={compact ? 25 : 28}/>}<Text style={styles.buttonText}>{label}</Text></View></Pressable>;
}
export function Header({ title, left, right }: { title: string; left?: React.ReactNode; right?: React.ReactNode }) {
  return <View style={styles.header}><View style={styles.side}>{left}</View><Text style={styles.title}>{title}</Text><View style={[styles.side, { alignItems: 'flex-end' }]}>{right}</View></View>;
}
const styles = StyleSheet.create({ sound: { width: 64, height: 64, borderRadius: 32, backgroundColor: theme.colors.white, alignItems: 'center', justifyContent: 'center', ...theme.shadows }, button: { borderRadius: 26, paddingHorizontal: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: theme.colors.navy, ...theme.shadows }, buttonContents: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }, buttonText: { color: theme.colors.navy, fontWeight: '900', fontSize: 25, letterSpacing: 1 }, header: { height: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, side: { width: 76 }, title: { color: theme.colors.navy, fontWeight: '900', fontSize: 19, letterSpacing: 2 } });
