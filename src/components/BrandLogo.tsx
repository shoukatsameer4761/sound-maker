import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';
import { theme } from '../constants/theme';

export function BrandLogo() {
  return <View style={styles.row} accessibilityRole="image" accessibilityLabel="Monster Maker logo">
    <Svg width={52} height={52} viewBox="0 0 100 100">
      <Circle cx="50" cy="55" r="37" fill={theme.colors.blue} stroke={theme.colors.navy} strokeWidth="5"/>
      <Path d="M36 24 40 7l12 15L63 8l5 20" fill={theme.colors.coral} stroke={theme.colors.navy} strokeWidth="4" strokeLinejoin="round"/>
      <Path d="M15 55Q2 40 8 32q17 2 25 21m52 2q13-15 7-23-17 2-25 21" fill={theme.colors.mint} stroke={theme.colors.navy} strokeWidth="4" strokeLinejoin="round"/>
      <Ellipse cx="39" cy="49" rx="8" ry="10" fill={theme.colors.paper} stroke={theme.colors.navy} strokeWidth="2"/><Ellipse cx="62" cy="49" rx="8" ry="10" fill={theme.colors.paper} stroke={theme.colors.navy} strokeWidth="2"/><Circle cx="41" cy="51" r="3" fill={theme.colors.navy}/><Circle cx="60" cy="51" r="3" fill={theme.colors.navy}/>
      <Path d="m44 62 12 0-6 10Z" fill={theme.colors.yellow} stroke={theme.colors.navy} strokeWidth="2" strokeLinejoin="round"/><Path d="M39 73q11 7 22 0" fill="none" stroke={theme.colors.navy} strokeWidth="3" strokeLinecap="round"/>
    </Svg>
    <View><Text style={styles.monster}>MONSTER</Text><Text style={styles.maker}>MAKER!</Text></View>
  </View>;
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: 7 }, monster: { color: theme.colors.navy, fontSize: 18, lineHeight: 20, fontWeight: '900', letterSpacing: .8 }, maker: { color: theme.colors.coral, fontSize: 18, lineHeight: 20, fontWeight: '900', letterSpacing: .8 } });
