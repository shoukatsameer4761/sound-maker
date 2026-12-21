import React, { memo } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Rect, Polygon } from 'react-native-svg';
import { Monster } from '../context/GameContext';

function MonsterViewBase({ monster, size = 230 }: { monster: Monster; size?: number }) {
  const isTall = monster.body === 'tall'; const rx = monster.body === 'round' ? 98 : monster.body === 'fluffy' ? 82 : 90;
  return <View style={{ width: size, height: size * 1.12, alignItems: 'center', justifyContent: 'center' }}>
    <Svg width={size} height={size * 1.12} viewBox="0 0 220 245">
      {monster.arms % 3 === 0 && <><Path d="M46 140 Q14 125 19 166 Q25 184 50 171" fill={monster.color} stroke="#073B4C" strokeWidth="7" strokeLinecap="round"/><Path d="M174 140 Q206 125 201 166 Q195 184 170 171" fill={monster.color} stroke="#073B4C" strokeWidth="7" strokeLinecap="round"/></>}
      {monster.body === 'fluffy' && <><Circle cx="61" cy="92" r="30" fill={monster.color}/><Circle cx="159" cy="92" r="30" fill={monster.color}/><Circle cx="48" cy="124" r="27" fill={monster.color}/><Circle cx="172" cy="124" r="27" fill={monster.color}/></>}
      <Ellipse cx="110" cy="137" rx={rx} ry={isTall ? 100 : 88} fill={monster.color} stroke="#073B4C" strokeWidth="7"/>
      {monster.hat % 3 === 0 && <><Path d="M78 58 L97 21 L109 57 L124 17 L144 59Z" fill="#EF476F" stroke="#073B4C" strokeWidth="6" strokeLinejoin="round"/><Circle cx="97" cy="22" r="7" fill="#FFD166"/><Circle cx="124" cy="18" r="7" fill="#FFD166"/></>}
      {monster.hat % 3 === 1 && <><Path d="M66 73 Q110 3 154 73Z" fill="#FFD166" stroke="#073B4C" strokeWidth="6"/><Circle cx="110" cy="38" r="8" fill="#EF476F"/></>}
      {monster.hat % 3 === 2 && <><Rect x="65" y="56" width="90" height="17" rx="8" fill="#118AB2" stroke="#073B4C" strokeWidth="5"/><Path d="M80 59 L87 34 L97 58 M124 58 L136 34 L141 59" fill="#06D6A0" stroke="#073B4C" strokeWidth="5" strokeLinejoin="round"/></>}
      {monster.eyes % 3 === 0 ? <><Ellipse cx="82" cy="118" rx="20" ry="26" fill="white" stroke="#073B4C" strokeWidth="4"/><Ellipse cx="138" cy="118" rx="20" ry="26" fill="white" stroke="#073B4C" strokeWidth="4"/><Circle cx="88" cy="121" r="8" fill="#073B4C"/><Circle cx="132" cy="121" r="8" fill="#073B4C"/></> : monster.eyes % 3 === 1 ? <><Path d="M64 120 Q81 98 98 120 M122 120 Q139 98 156 120" fill="none" stroke="#073B4C" strokeWidth="8" strokeLinecap="round"/><Circle cx="81" cy="124" r="6" fill="#073B4C"/><Circle cx="139" cy="124" r="6" fill="#073B4C"/></> : <><Circle cx="82" cy="119" r="18" fill="white" stroke="#073B4C" strokeWidth="4"/><Circle cx="138" cy="119" r="18" fill="white" stroke="#073B4C" strokeWidth="4"/><Circle cx="82" cy="119" r="8" fill="#073B4C"/><Circle cx="138" cy="119" r="8" fill="#073B4C"/><Path d="M72 106 L92 132 M128 106 L148 132" stroke="#073B4C" strokeWidth="3"/></>}
      <Circle cx="64" cy="151" r="9" fill="#EF476F" opacity=".65"/><Circle cx="156" cy="151" r="9" fill="#EF476F" opacity=".65"/>
      {monster.mouth % 3 === 0 ? <Path d="M91 153 Q110 177 129 153" fill="none" stroke="#073B4C" strokeWidth="6" strokeLinecap="round"/> : monster.mouth % 3 === 1 ? <Ellipse cx="110" cy="160" rx="12" ry="17" fill="#073B4C"/> : <><Path d="M91 157 Q110 171 129 157" fill="none" stroke="#073B4C" strokeWidth="6" strokeLinecap="round"/><Path d="M105 166 L115 166 L110 175Z" fill="#EF476F"/></>}
      {monster.arms % 3 === 1 && <><Path d="M50 151 L24 174 M170 151 L196 174" stroke="#073B4C" strokeWidth="8" strokeLinecap="round"/><Circle cx="22" cy="177" r="12" fill="#FFD166" stroke="#073B4C" strokeWidth="4"/><Circle cx="198" cy="177" r="12" fill="#FFD166" stroke="#073B4C" strokeWidth="4"/></>}
      {monster.arms % 3 === 2 && <><Path d="M50 145 Q20 105 21 82 M170 145 Q200 105 199 82" stroke="#073B4C" strokeWidth="8" strokeLinecap="round"/><Polygon points="10,79 20,58 30,79 48,83 30,94 20,112 12,94 0,88" fill="#FFD166"/><Polygon points="190,79 200,58 210,79 220,83 202,94 200,112 190,94 178,88" fill="#FFD166"/></>}
    </Svg>
  </View>;
}
export const MonsterView = memo(MonsterViewBase);
