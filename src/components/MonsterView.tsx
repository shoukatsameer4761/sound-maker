import React, { memo } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Polygon } from 'react-native-svg';
import { Monster } from '../context/GameContext';
import { theme } from '../constants/theme';

function CreatureViewBase({ monster, size = 230 }: { monster: Monster; size?: number }) {
  const isBird = monster.body === 'bird';
  const isBunny = monster.body === 'bunny';
  const isBear = monster.body === 'bear';
  const outline = theme.colors.navy;
  return <View style={{ width: size, height: size * 1.12, alignItems: 'center', justifyContent: 'center' }}>
    <Svg width={size} height={size * 1.12} viewBox="0 0 220 245">
      {monster.tail % 3 === 0 && <><Path d={isBird ? 'M166 157 Q205 137 200 104 Q183 120 169 119Z' : 'M166 151 Q213 136 203 101 Q191 121 168 121Z'} fill={monster.color} stroke={outline} strokeWidth="6" strokeLinejoin="round"/><Path d="M185 132q18-8 16-25" fill="none" stroke={theme.colors.paper} strokeWidth="8" strokeLinecap="round"/></>}
      {monster.tail % 3 === 1 && <><Path d="M162 151q52-42 44 8-5 30-43 18Z" fill={monster.color} stroke={outline} strokeWidth="6"/><Path d="M185 153q20-20 21 4" fill="none" stroke={theme.colors.paper} strokeWidth="9" strokeLinecap="round"/></>}
      {monster.tail % 3 === 2 && <><Path d="M163 155q38-38 51-11 10 24-45 38Z" fill={theme.colors.coral} stroke={outline} strokeWidth="6"/><Path d="m181 153 23-9m-28 20 33-1m-40 10 30 8" stroke={theme.colors.yellow} strokeWidth="5" strokeLinecap="round"/></>}
      {monster.wings % 3 === 0 && <><Path d="M50 139Q17 120 18 160q3 23 35 24M170 139q33-19 32 21-3 23-35 24" fill={monster.color} stroke={outline} strokeWidth="7" strokeLinecap="round"/></>}
      {monster.wings % 3 === 1 && <><Path d="M53 145Q12 117 25 91q22 8 35 37-9-43 10-50 18 23 7 65M167 145q41-28 28-54-22 8-35 37 9-43-10-50-18 23-7 65" fill="#FFF8E8" stroke={outline} strokeWidth="6" strokeLinejoin="round"/></>}
      {monster.wings % 3 === 2 && <><Path d="M52 145q-42-10-37 18 4 22 43 15m110-33q42-10 37 18-4 22-43 15" fill={theme.colors.yellow} stroke={outline} strokeWidth="6"/><Path d="m23 159 21 8m-16-21 20 15m149-2 21-8m-16 21 20-15" stroke={theme.colors.coral} strokeWidth="5" strokeLinecap="round"/></>}

      {isBear && <><Circle cx="55" cy="78" r="30" fill={monster.color} stroke={outline} strokeWidth="6"/><Circle cx="165" cy="78" r="30" fill={monster.color} stroke={outline} strokeWidth="6"/><Circle cx="55" cy="78" r="12" fill={theme.colors.coral}/><Circle cx="165" cy="78" r="12" fill={theme.colors.coral}/></>}
      {isBunny && <><Ellipse cx="77" cy="63" rx="20" ry="52" transform="rotate(-12 77 63)" fill={monster.color} stroke={outline} strokeWidth="6"/><Ellipse cx="143" cy="63" rx="20" ry="52" transform="rotate(12 143 63)" fill={monster.color} stroke={outline} strokeWidth="6"/><Ellipse cx="77" cy="62" rx="8" ry="34" transform="rotate(-12 77 62)" fill={theme.colors.coral}/><Ellipse cx="143" cy="62" rx="8" ry="34" transform="rotate(12 143 62)" fill={theme.colors.coral}/></>}
      {monster.body === 'fox' && <><Path d="M43 95 50 38 91 73M177 95l-7-57-41 35" fill={monster.color} stroke={outline} strokeWidth="7" strokeLinejoin="round"/><Path d="m59 70 4-20 16 17m82 3-4-20-16 17" fill={theme.colors.coral}/></>}
      <Ellipse cx="110" cy={isBird ? 142 : 137} rx={isBird ? 77 : isBear ? 84 : 82} ry={isBird ? 78 : 85} fill={monster.color} stroke={outline} strokeWidth="7"/>
      {isBird && <><Path d="M54 130q-25 3-31 25 24-3 38-17m105-8q25 3 31 25-24-3-38-17" fill="#FFF8E8" stroke={outline} strokeWidth="5" strokeLinejoin="round"/><Path d="M100 155q10-11 20 0l-10 17Z" fill={theme.colors.orange} stroke={outline} strokeWidth="4" strokeLinejoin="round"/><Path d="M84 211v8m52-8v8m-62 0h21m31 0h21" stroke={outline} strokeWidth="6" strokeLinecap="round"/></>}
      {!isBird && monster.ears % 5 === 0 && !isBunny && !isBear && <><Path d="M48 103 53 48l43 39m28 0 43-39 5 55" fill={monster.color} stroke={outline} strokeWidth="6" strokeLinejoin="round"/><Path d="m62 82 3-20 17 16m73 4-3-20-17 16" fill={theme.colors.coral}/></>}
      {!isBird && monster.ears % 5 === 1 && <><Circle cx="48" cy="89" r="25" fill={monster.color} stroke={outline} strokeWidth="6"/><Circle cx="172" cy="89" r="25" fill={monster.color} stroke={outline} strokeWidth="6"/><Circle cx="48" cy="89" r="10" fill={theme.colors.coral}/><Circle cx="172" cy="89" r="10" fill={theme.colors.coral}/></>}
      {!isBird && monster.ears % 5 === 2 && <><Path d="M48 103 55 49l39 40m34 0 39-40 7 54" fill={monster.color} stroke={outline} strokeWidth="6" strokeLinejoin="round"/><Path d="m62 83 4-18 15 14m77 4-4-18-15 14" fill="#FFF8E8"/></>}
      {!isBird && monster.ears % 5 === 3 && <><Path d="M75 76q-18-50 4-54 24-2 21 52m22 2q-3-54 21-52 22 4 4 54" fill={theme.colors.yellow} stroke={outline} strokeWidth="6"/><Circle cx="84" cy="38" r="5" fill={theme.colors.coral}/><Circle cx="137" cy="38" r="5" fill={theme.colors.coral}/></>}
      {!isBird && monster.ears % 5 === 4 && <><Path d="M51 98q-6-48 17-48t26 48m32 0q3-48 26-48t17 48" fill={theme.colors.coral} stroke={outline} strokeWidth="6"/><Circle cx="68" cy="63" r="6" fill={theme.colors.yellow}/><Circle cx="152" cy="63" r="6" fill={theme.colors.yellow}/></>}

      {isBunny && <Ellipse cx="110" cy="178" rx="19" ry="13" fill="#FFF8E8" stroke={outline} strokeWidth="4"/>}
      {isBear && <Ellipse cx="110" cy="156" rx="27" ry="21" fill="#FFF8E8" stroke={outline} strokeWidth="4"/>}
      <Ellipse cx="82" cy="119" rx="19" ry="24" fill="#FFF8E8" stroke={outline} strokeWidth="4"/><Ellipse cx="138" cy="119" rx="19" ry="24" fill="#FFF8E8" stroke={outline} strokeWidth="4"/><Circle cx="87" cy="122" r="8" fill={outline}/><Circle cx="133" cy="122" r="8" fill={outline}/>
      {monster.eyes % 5 === 1 && <><Path d="M64 112q17-20 34 0m24 0q17-20 34 0" fill="none" stroke={outline} strokeWidth="5" strokeLinecap="round"/><Path d="m69 101-4-6m14 1-1-7m50 7 1-7m14 12 4-6" stroke={outline} strokeWidth="3" strokeLinecap="round"/></>}
      {monster.eyes % 5 === 2 && <><Path d="M59 115h45m12 0h45m-57 0 6-3m-6 3-6-3" fill="none" stroke={theme.colors.blue} strokeWidth="4" strokeLinecap="round"/><Path d="M67 119q0-13 15-13t15 13m26 0q0-13 15-13t15 13" fill="none" stroke={theme.colors.blue} strokeWidth="4"/></>}
      {monster.eyes % 5 === 3 && <><Path d="m87 115 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Zm46 0 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill={theme.colors.yellow}/></>}
      {monster.eyes % 5 === 4 && <><Path d="M64 119q18-22 36 0m28 0q10 9 20 0" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round"/><Circle cx="82" cy="123" r="6" fill={outline}/></>}
      <Circle cx="63" cy="151" r="10" fill={theme.colors.coral} opacity=".65"/><Circle cx="157" cy="151" r="10" fill={theme.colors.coral} opacity=".65"/>
      {!isBird && monster.mouth % 5 === 0 && <><Ellipse cx="110" cy={isBear ? 151 : 157} rx="9" ry="7" fill={outline}/><Path d="M110 164q-12 15-23 0m23 0q12 15 23 0" fill="none" stroke={outline} strokeWidth="5" strokeLinecap="round"/></>}
      {!isBird && monster.mouth % 5 === 1 && <><Path d="M89 156q21 18 42 0" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round"/><Path d="M103 166h14v5q-7 8-14 0Z" fill={theme.colors.coral}/></>}
      {!isBird && monster.mouth % 5 === 2 && <><Ellipse cx="110" cy="159" rx="12" ry="16" fill={outline}/><Ellipse cx="110" cy="166" rx="6" ry="5" fill={theme.colors.coral}/></>}
      {!isBird && monster.mouth % 5 === 3 && <><Path d="M90 158q20 10 40 0" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round"/><Path d="M102 161q8-12 16 0-8 10-16 0Z" fill={theme.colors.coral}/></>}
      {!isBird && monster.mouth % 5 === 4 && <><Path d="M89 157q21 18 42 0" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round"/><Path d="m99 161 8 0-4 12Zm22 0-8 0 4 12Z" fill={theme.colors.paper} stroke={outline} strokeWidth="2"/></>}
      {monster.ears % 5 === 4 && !isBird && <><Path d="M62 150h-14m17 9H48m110-9h14m-17 9h14" stroke={outline} strokeWidth="3" strokeLinecap="round"/></>}
      {isBird && <><Path d="M95 166q15 9 30 0" fill="none" stroke={outline} strokeWidth="4" strokeLinecap="round"/><Circle cx="106" cy="158" r="3" fill={outline}/></>}
      {monster.ears % 5 === 3 && <Polygon points="110,37 116,48 128,50 119,58 121,70 110,64 99,70 101,58 92,50 104,48" fill={theme.colors.yellow} stroke={outline} strokeWidth="3"/>}
    </Svg>
  </View>;
}
export const MonsterView = memo(CreatureViewBase);
