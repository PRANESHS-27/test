import { useCallback, useRef } from 'react';
import { useGameStore } from '../store/useGameStore';

export function useSoundFx() {
  const ctxRef = useRef(null);

  const playTone = useCallback((freq, duration = 0.08, type = 'sine', gainVal = 0.05) => {
    if (!useGameStore.getState().soundEnabled) return;
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore blocked audio contexts safely
    }
  }, []);

  const playJump = useCallback(() => playTone(320, 0.11, 'triangle', 0.05), [playTone]);
  const playInteract = useCallback(() => {
    playTone(540, 0.07, 'sine', 0.05);
    setTimeout(() => playTone(760, 0.09, 'sine', 0.045), 55);
  }, [playTone]);
  const playDiscover = useCallback(() => {
    playTone(440, 0.08, 'triangle', 0.05);
    setTimeout(() => playTone(660, 0.12, 'triangle', 0.05), 75);
  }, [playTone]);

  return { playJump, playInteract, playDiscover };
}
