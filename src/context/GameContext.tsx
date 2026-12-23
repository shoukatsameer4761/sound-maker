import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { soundManager } from '../utils/soundManager';

export type Body = 'fox' | 'bunny' | 'bear' | 'bird';
export type Monster = { body: Body; color: string; eyes: number; mouth: number; ears: number; wings: number; tail: number };
const initial: Monster = { body: 'fox', color: '#FF9F1C', eyes: 0, mouth: 0, ears: 0, wings: 0, tail: 0 };
type GameValue = { monster: Monster; setPart: <K extends keyof Monster>(key: K, value: Monster[K]) => void; reset: () => void; muted: boolean; toggleMuted: () => void };
const GameContext = createContext<GameValue | null>(null);
export function GameProvider({ children }: React.PropsWithChildren) {
  const [monster, setMonster] = useState(initial); const [muted, setMuted] = useState(false);
  useEffect(() => () => soundManager.dispose(), []);
  const value = useMemo<GameValue>(() => ({ monster, setPart: (key, val) => setMonster(m => ({ ...m, [key]: val })), reset: () => setMonster(initial), muted, toggleMuted: () => setMuted(v => { const next = !v; soundManager.setMuted(next); return next; }) }), [monster, muted]);
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
export function useGame() { const value = useContext(GameContext); if (!value) throw new Error('useGame must be inside GameProvider'); return value; }
