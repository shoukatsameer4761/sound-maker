import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';
import { theme } from '../constants/theme';

export function BrandLogo() {
  return <View style={styles.row} accessibilityRole="image" accessibilityLabel="Monster Maker logo">
    <Svg width={52} height={52} viewBox="0 0 100 100">
      <Circle cx="50" cy="53" r="39" fill={theme.colors.mint} stroke={theme.colors.navy} strokeWidth="5"/>
      <Path d="M23 30 32 9l12 19L54 6l12 23L78 14l-4 24" fill={theme.colors.coral} stroke={theme.colors.navy} strokeWidth="4" strokeLinejoin="round"/>
      <Ellipse cx="39" cy="48" rx="8" ry="11" fill={theme.colors.paper} stroke={theme.colors.navy} strokeWidth="2"/><Ellipse cx="62" cy="48" rx="8" ry="11" fill={theme.colors.paper} stroke={theme.colors.navy} strokeWidth="2"/><Circle cx="41" cy="50" r="3" fill={theme.colors.navy}/><Circle cx="60" cy="50" r="3" fill={theme.colors.navy}/><Path d="M42 66q8 9 16 0" fill="none" stroke={theme.colors.navy} strokeWidth="3" strokeLinecap="round"/>
    </Svg>
    <View><Text style={styles.monster}>MONSTER</Text><Text style={styles.maker}>MAKER!</Text></View>
  </View>;
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: 7 }, monster: { color: theme.colors.navy, fontSize: 18, lineHeight: 20, fontWeight: '900', letterSpacing: .8 }, maker: { color: theme.colors.coral, fontSize: 18, lineHeight: 20, fontWeight: '900', letterSpacing: .8 } });
