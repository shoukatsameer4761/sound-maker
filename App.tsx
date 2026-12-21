import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { GameProvider } from './src/context/GameContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { BuilderScreen } from './src/screens/BuilderScreen';
import { StageScreen } from './src/screens/StageScreen';
import { theme } from './src/constants/theme';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export type RootStackParamList = { Home: undefined; Builder: undefined; Stage: undefined };
const Stack = createNativeStackNavigator<RootStackParamList>();
const navigationTheme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: theme.colors.paper } };
export default function App() {
  return <GestureHandlerRootView style={{ flex: 1 }}><SafeAreaProvider><GameProvider><NavigationContainer theme={navigationTheme}><StatusBar style="dark" hidden={false}/><Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false, animation: 'fade_from_bottom', contentStyle: { backgroundColor: theme.colors.paper } }}><Stack.Screen name="Home" component={HomeScreen}/><Stack.Screen name="Builder" component={BuilderScreen}/><Stack.Screen name="Stage" component={StageScreen}/></Stack.Navigator></NavigationContainer></GameProvider></SafeAreaProvider></GestureHandlerRootView>;
}
