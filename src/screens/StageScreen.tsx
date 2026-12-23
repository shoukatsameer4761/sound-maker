import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withTiming, withRepeat, withSpring } from 'react-native-reanimated';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
import { useGame } from '../context/GameContext';
import { MonsterView } from '../components/MonsterView';
import { Button, Header, SoundButton } from '../components/ui';
import { theme } from '../constants/theme';
import { RootStackParamList } from '../../App';
import { soundManager } from '../utils/soundManager';
import { Icon, IconName } from '../components/Icon';
import { SafeAreaView } from 'react-native-safe-area-context';

const scenes: { name: string; color: string; icon: IconName; decoration: IconName }[] = [{ name: 'SUNNY MEADOW', color: '#C9EEFF', icon: 'flower', decoration: 'leaf' }, { name: 'BIRDHOUSE TREE', color: '#C9EDC3', icon: 'trees', decoration: 'balloon' }];
function SwayingNature({ name, left, top, delay = 0 }: { name: IconName; left: `${number}%`; top: `${number}%`; delay?: number }) {
  const sway = useSharedValue(0);
  React.useEffect(() => { sway.value = withRepeat(withSequence(withTiming(-9, { duration: 1200 + delay }), withTiming(9, { duration: 1200 + delay })), -1, true); }, [delay, sway]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: sway.value * .4 }, { rotate: `${sway.value}deg` }] }));
  return <Animated.View style={[styles.floatingNature, { left, top }, style]}><Icon name={name} size={28} color={theme.colors.leaf}/></Animated.View>;
}
export function StageScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Stage'>) {
  const { monster, reset, muted } = useGame(); const [scene, setScene] = useState(0); const [dance, setDance] = useState(false); const [sparkle, setSparkle] = useState(0);
  React.useEffect(() => { soundManager.setMuted(muted); }, [muted]);
  const motion = useSharedValue(0);
  const idle = useSharedValue(0);
  React.useEffect(() => { idle.value = withRepeat(withSequence(withTiming(-4, { duration: 1050 }), withTiming(4, { duration: 1050 })), -1, true); }, [idle]);
  React.useEffect(() => { motion.value = dance ? withRepeat(withSequence(withTiming(-10, { duration: 250 }), withTiming(10, { duration: 250 })), -1, true) : withSpring(0); }, [dance, motion]);
  const monsterStyle = useAnimatedStyle(() => ({ transform: [{ translateY: dance ? Math.abs(motion.value) : idle.value }, { rotate: dance ? `${motion.value}deg` : `${idle.value}deg` }] }));
  const react = () => { const kind = Math.floor(Math.random() * 3); motion.value = kind === 0 ? withSequence(withTiming(-40, { duration: 180 }), withSpring(0)) : withSequence(withTiming(13, { duration: 80 }), withTiming(-13, { duration: 80 }), withSpring(0)); setSparkle(v => v + 1); void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); void soundManager.play(kind === 0 ? 'boing' : 'giggle'); };
  return <SafeAreaView edges={['top', 'bottom']} style={styles.page}>
    <Header title="MEADOW SHOW!" left={<Pressable accessibilityRole="button" accessibilityLabel="Edit creature" onPress={() => navigation.navigate('Builder')} style={styles.edit}><Icon name="edit" size={27}/></Pressable>} right={<SoundButton/>}/>
    <View style={[styles.backdrop, { backgroundColor: scenes[scene].color }]}>
      <View style={styles.sky}><Icon name="sparkles" size={30} color={theme.colors.white}/><Icon name="cloud" size={36} color={theme.colors.white}/><Icon name="sparkles" size={23} color={theme.colors.white}/></View><View style={styles.sceneEmoji}><Icon name={scenes[scene].icon} size={45} color={theme.colors.navy}/></View>
      <SwayingNature name="flower" left="8%" top="28%"/><SwayingNature name="leaf" left="78%" top="38%" delay={300}/><SwayingNature name="star" left="15%" top="70%" delay={500}/><SwayingNature name="flower" left="80%" top="72%" delay={700}/>
      <Pressable accessibilityRole="button" accessibilityLabel="Tap monster for a reaction" onPress={react} style={styles.monsterHit}><Animated.View style={monsterStyle}><MonsterView monster={monster} size={240}/></Animated.View></Pressable>
      {sparkle > 0 && <View key={sparkle} style={styles.confetti}><Icon name="sparkles" size={28} color={theme.colors.coral}/><Icon name="star" size={23} color={theme.colors.orange}/><Icon name="sparkles" size={28} color={theme.colors.blue}/></View>}
      <View style={styles.stageFloor}><Icon name="flower" size={30} color={theme.colors.coral}/><Icon name="leaf" size={34} color={theme.colors.blue}/><Icon name={scenes[scene].decoration} size={31} color={theme.colors.mint}/></View>
    </View>
    <View style={styles.sceneRow}><Text style={styles.sceneLabel}>{scenes[scene].name}</Text><Pressable accessibilityRole="button" accessibilityLabel="Change stage background" onPress={() => { setScene(v => (v + 1) % scenes.length); void Haptics.selectionAsync(); }} style={styles.switch}><Icon name="landscape" size={23}/><Text style={styles.switchText}>CHANGE</Text></Pressable></View>
    <View style={styles.actionRow}><View style={{ flex: 1 }}><Button label={dance ? 'STOP' : 'DANCE!'} icon={dance ? 'stop' : 'dance'} onPress={() => setDance(v => !v)} color={theme.colors.yellow}/></View><View style={{ flex: 1 }}><Button label="NEW" icon="refresh" onPress={() => { reset(); navigation.popToTop(); }} color={theme.colors.coral}/></View></View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: theme.colors.paper, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 18 }, edit: { width: 64, height: 64, borderRadius: 32, backgroundColor: theme.colors.white, alignItems: 'center', justifyContent: 'center', ...theme.shadows }, backdrop: { flex: 1, marginTop: 9, marginBottom: 8, borderRadius: 35, borderWidth: 4, borderColor: theme.colors.navy, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }, sky: { position: 'absolute', top: 32, left: 20, flexDirection: 'row', gap: 16, alignItems: 'center' }, sceneEmoji: { position: 'absolute', top: 24, right: 26 }, floatingNature: { position: 'absolute', zIndex: 1 }, monsterHit: { minWidth: 260, minHeight: 300, alignItems: 'center', justifyContent: 'center' }, confetti: { position: 'absolute', top: '43%', flexDirection: 'row', alignItems: 'center', gap: 16 }, stageFloor: { position: 'absolute', bottom: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }, sceneRow: { height: 62, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, sceneLabel: { color: theme.colors.navy, fontSize: 17, fontWeight: '900', letterSpacing: 1 }, switch: { minHeight: 58, borderRadius: 20, paddingHorizontal: 18, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.white, borderWidth: 3, borderColor: theme.colors.navy }, switchText: { color: theme.colors.navy, fontSize: 16, fontWeight: '900' }, actionRow: { flexDirection: 'row', gap: 12 } });
