import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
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

const bodies: Body[] = ['blob', 'fluffy', 'tall', 'round'];
const bodyMonster = (body: Body) => ({ body, color: '#06D6A0', eyes: 0, mouth: 0, hat: 0, arms: 0 } as const);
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
    <FloatingDot left="8%" top="14%" name="sparkles"/><FloatingDot left="83%" top="23%" name="cloud"/><FloatingDot left="12%" top="67%" name="star"/><FloatingDot left="82%" top="62%" name="sparkles"/>
    <View style={styles.top}><BrandLogo/><SoundButton/></View>
    <Text style={styles.prompt}>PICK YOUR MONSTER!</Text>
    <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>{bodies.map(body => <Pressable key={body} accessibilityRole="button" accessibilityLabel={`Choose ${body} monster`} onPress={() => { setSelected(body); setPart('body', body); void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }} style={[styles.card, selected === body && styles.active]}><MonsterView monster={bodyMonster(body)} size={110}/><Text style={styles.cardLabel}>{body.toUpperCase()}</Text>{selected === body && <View style={styles.check}><Icon name="check" size={23} color={theme.colors.coral}/></View>}</Pressable>)}</ScrollView>
    <Animated.View style={[styles.play, pulseStyle]}><Button label="PLAY!" icon="play" onPress={() => navigation.navigate('Builder')}/></Animated.View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: theme.colors.paper, paddingHorizontal: 22, paddingTop: 12, paddingBottom: 18, alignItems: 'center' }, top: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, prompt: { color: theme.colors.navy, fontWeight: '900', fontSize: 17, marginTop: 12, marginBottom: 6, letterSpacing: 1 }, grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, paddingBottom: 10 }, card: { width: '46%', minHeight: 190, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.white, borderRadius: 26, borderWidth: 4, borderColor: 'transparent', ...theme.shadows }, active: { borderColor: theme.colors.coral, backgroundColor: '#FFF0F2' }, cardLabel: { fontSize: 15, fontWeight: '900', color: theme.colors.navy, marginTop: -5, letterSpacing: 1 }, check: { position: 'absolute', top: 11, right: 11 }, play: { width: '90%', paddingTop: 5 }, float: { position: 'absolute' } });
