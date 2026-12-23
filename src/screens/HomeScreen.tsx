import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Path, Circle } from 'react-native-svg';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useGame, Body } from '../context/GameContext';
import { MonsterView } from '../components/MonsterView';
import { Button, SoundButton } from '../components/ui';
import { theme } from '../constants/theme';
import { BrandLogo } from '../components/BrandLogo';
import { Icon, IconName } from '../components/Icon';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { RootStackParamList } from '../../App';

const bodies: Body[] = ['fox', 'bunny', 'bear', 'bird'];
const bodyColors: Record<Body, string> = { fox: '#FF9F1C', bunny: '#B388EB', bear: '#FFD166', bird: '#118AB2' };
const bodyMonster = (body: Body) => ({ body, color: bodyColors[body], eyes: 0, mouth: 0, ears: 0, wings: 0, tail: 0 } as const);
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
function AnimalCard({ body, selected, onSelect }: { body: Body; selected: boolean; onSelect: () => void }) {
  const scale = useSharedValue(1);
  const motion = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return <AnimatedPressable accessibilityRole="button" accessibilityLabel={`Choose ${body}`} accessibilityState={{ selected }} onPress={onSelect} onPressIn={() => { scale.value = withSpring(.94, { damping: 9 }); }} onPressOut={() => { scale.value = withSpring(1, { damping: 7 }); }} style={[styles.card, selected && styles.active, motion]}>
    <MonsterView monster={bodyMonster(body)} size={110}/><Text style={styles.cardLabel}>{body.toUpperCase()}</Text>{selected && <View style={styles.check}><Icon name="check" size={23} color={theme.colors.coral}/></View>}
  </AnimatedPressable>;
}
function MeadowBackdrop() {
  return <View pointerEvents="none" style={styles.meadow}><Svg width="100%" height="100%" viewBox="0 0 400 120" preserveAspectRatio="none"><Path d="M0 61Q70 21 142 64T280 54t120 2v64H0Z" fill={theme.colors.grass}/><Path d="M0 83q95-42 182 1t218-5v41H0Z" fill={theme.colors.leaf}/><Circle cx="43" cy="71" r="7" fill={theme.colors.coral}/><Circle cx="43" cy="71" r="3" fill={theme.colors.yellow}/><Circle cx="334" cy="56" r="6" fill={theme.colors.white}/><Circle cx="334" cy="56" r="3" fill={theme.colors.yellow}/><Path d="M278 73v-29m0 10-12-12m12 18 12-13" stroke={theme.colors.bark} strokeWidth="5" strokeLinecap="round"/><Circle cx="278" cy="34" r="20" fill={theme.colors.leaf}/></Svg></View>;
}
function FloatingDot({ left, top, name }: { left: `${number}%`; top: `${number}%`; name: IconName }) {
  const y = useSharedValue(0); React.useEffect(() => { y.value = withRepeat(withSequence(withTiming(-12, { duration: 1500 }), withTiming(0, { duration: 1500 })), -1, true); }, [y]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return <Animated.View style={[styles.float, { left, top }, style]}><Icon name={name} size={31} color={theme.colors.orange}/></Animated.View>;
}
export function HomeScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Home'>) {
  const { monster, setPart } = useGame(); const [selected, setSelected] = useState<Body>(monster.body); const pulse = useSharedValue(1);
  React.useEffect(() => { pulse.value = withRepeat(withSequence(withTiming(1.035, { duration: 850 }), withTiming(1, { duration: 850 })), -1, true); }, [pulse]);
  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }] }));
  return <SafeAreaView edges={['top', 'bottom']} style={styles.page}>
    <MeadowBackdrop/>
    <FloatingDot left="8%" top="14%" name="sparkles"/><FloatingDot left="83%" top="23%" name="cloud"/><FloatingDot left="12%" top="67%" name="star"/><FloatingDot left="82%" top="62%" name="sparkles"/>
    <View style={styles.top}><BrandLogo/><SoundButton/></View>
    <Text style={styles.prompt}>PICK A FOREST FRIEND!</Text>
    <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>{bodies.map(body => <AnimalCard key={body} body={body} selected={selected === body} onSelect={() => { setSelected(body); setPart('body', body); setPart('color', bodyColors[body]); void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}/>)}</ScrollView>
    <Animated.View style={[styles.play, pulseStyle]}><Button label="PLAY!" icon="play" onPress={() => navigation.navigate('Builder')}/></Animated.View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: theme.colors.paper, paddingHorizontal: 22, paddingTop: 12, paddingBottom: 18, alignItems: 'center' }, meadow: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 105, opacity: .92 }, top: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, prompt: { color: theme.colors.navy, fontWeight: '900', fontSize: 17, marginTop: 12, marginBottom: 6, letterSpacing: 1 }, grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, paddingBottom: 10 }, card: { width: '46%', minHeight: 190, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.white, borderRadius: 26, borderWidth: 4, borderColor: 'transparent', ...theme.shadows }, active: { borderColor: theme.colors.coral, backgroundColor: '#FFF0F2' }, cardLabel: { fontSize: 15, fontWeight: '900', color: theme.colors.navy, marginTop: -5, letterSpacing: 1 }, check: { position: 'absolute', top: 11, right: 11 }, play: { width: '90%', paddingTop: 5 }, float: { position: 'absolute' } });
