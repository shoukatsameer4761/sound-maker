import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
import { useGame, Monster } from '../context/GameContext';
import { MonsterView } from '../components/MonsterView';
import { Button, Header, SoundButton } from '../components/ui';
import { palette, theme } from '../constants/theme';
import { RootStackParamList } from '../../App';
import { Icon, IconName } from '../components/Icon';
import { SafeAreaView } from 'react-native-safe-area-context';

type Category = 'Color' | 'Eyes' | 'Mouth' | 'Hats' | 'Arms';
const categories: { name: Category; icon: IconName }[] = [{ name: 'Color', icon: 'palette' }, { name: 'Eyes', icon: 'eye' }, { name: 'Mouth', icon: 'smile' }, { name: 'Hats', icon: 'crown' }, { name: 'Arms', icon: 'hands' }];
const optionIcons: Record<Exclude<Category, 'Color'>, IconName[]> = { Eyes: ['eye', 'wink', 'glasses', 'sparkle-eye', 'heart-eye'], Mouth: ['smile', 'surprise', 'tongue', 'grin', 'fang'], Hats: ['horns', 'hat', 'crown', 'flower', 'star'], Arms: ['hands', 'clap', 'muscle', 'wings', 'wand'] };
export function BuilderScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Builder'>) {
  const { monster, setPart } = useGame(); const [category, setCategory] = useState<Category>('Color'); const pop = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));
  const change = (key: keyof Monster, value: Monster[keyof Monster]) => { setPart(key as never, value as never); pop.value = withSequence(withTiming(.9, { duration: 90 }), withSpring(1, { damping: 5 })); void Haptics.selectionAsync(); };
  const randomize = () => { setPart('color', palette[Math.floor(Math.random() * palette.length)]); setPart('eyes', Math.floor(Math.random() * 3)); setPart('mouth', Math.floor(Math.random() * 3)); setPart('hat', Math.floor(Math.random() * 3)); setPart('arms', Math.floor(Math.random() * 3)); void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); };
  const options = category === 'Color' ? palette : [0, 1, 2, 3, 4];
  return <SafeAreaView edges={['top', 'bottom']} style={styles.page}>
    <Header title="MAKE IT YOURS" left={<Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => navigation.goBack()} style={styles.back}><Icon name="back" size={27}/></Pressable>} right={<SoundButton/>}/>
    <Animated.View style={[styles.stage, style]}><MonsterView monster={monster} size={220}/></Animated.View>
    <View style={styles.deck}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>{categories.map(item => <Pressable key={item.name} accessibilityRole="button" accessibilityState={{ selected: category === item.name }} onPress={() => setCategory(item.name)} style={[styles.tab, category === item.name && styles.tabActive]}><Icon name={item.icon} size={25}/><Text style={[styles.tabLabel, category === item.name && styles.tabLabelActive]}>{item.name}</Text></Pressable>)}</ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.options}>{options.map((value, index) => <Pressable key={`${category}-${index}`} accessibilityRole="button" accessibilityLabel={`${category} choice ${index + 1}`} onPress={() => change(category === 'Color' ? 'color' : ({ Eyes: 'eyes', Mouth: 'mouth', Hats: 'hat', Arms: 'arms' } as const)[category], value as never)} style={[styles.option, category === 'Color' ? { backgroundColor: value as string } : styles.optionArt, ((category === 'Color' && monster.color === value) || (category !== 'Color' && monster[({ Eyes: 'eyes', Mouth: 'mouth', Hats: 'hat', Arms: 'arms' } as const)[category]] === value)) && styles.optionSelected]}>{category !== 'Color' && <Icon name={optionIcons[category][index]} size={31}/>}</Pressable>)}</ScrollView>
      <View style={styles.actions}><Button label="" icon="dice" onPress={randomize} color={theme.colors.yellow} compact/><View style={{ flex: 1 }}><Button label="DONE!" icon="check" onPress={() => navigation.navigate('Stage')} color={theme.colors.mint}/></View></View>
    </View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: theme.colors.paper, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 12 }, back: { width: 64, height: 64, borderRadius: 32, backgroundColor: theme.colors.white, alignItems: 'center', justifyContent: 'center', ...theme.shadows }, stage: { flex: 1, minHeight: 220, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EAF8FF', borderRadius: 34, borderWidth: 4, borderColor: theme.colors.navy, marginVertical: 10 }, deck: { minHeight: 275 }, tabs: { gap: 8, paddingVertical: 6 }, tab: { minWidth: 74, minHeight: 72, borderRadius: 19, backgroundColor: theme.colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: 'transparent', paddingHorizontal: 8 }, tabActive: { borderColor: theme.colors.blue, backgroundColor: '#E9F7FC' }, tabLabel: { fontWeight: '800', color: theme.colors.navy, fontSize: 11 }, tabLabelActive: { color: theme.colors.blue }, options: { gap: 13, alignItems: 'center', paddingVertical: 12, paddingHorizontal: 4 }, option: { width: 64, height: 64, borderRadius: 32, borderWidth: 4, borderColor: theme.colors.white, alignItems: 'center', justifyContent: 'center', ...theme.shadows }, optionArt: { backgroundColor: '#E6DAFF' }, optionSelected: { borderColor: theme.colors.navy, transform: [{ scale: 1.08 }] }, actions: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 3 } });
