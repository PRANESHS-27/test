import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/useGameStore';

export function useKeyboardControls({ onInteract }) {
  const keysRef = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    run: false,
    jumpPressed: false,
  });

  useEffect(() => {
    const isTypingTarget = (target) => {
      if (!target) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
    };

    const handleKeyDown = (event) => {
      if (isTypingTarget(event.target)) return;

      const state = useGameStore.getState();

      if (event.code === 'Escape') {
        if (state.viewMode === 'world' && !state.activePanel) {
          event.preventDefault();
          state.togglePause();
        }
        return;
      }

      if (!state.hasStarted || state.isPaused || state.activePanel || state.viewMode !== 'world') {
        return;
      }

      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keysRef.current.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keysRef.current.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keysRef.current.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keysRef.current.right = true;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          keysRef.current.run = true;
          break;
        case 'Space':
          event.preventDefault();
          keysRef.current.jumpPressed = true;
          break;
        case 'KeyE':
          if (!event.repeat) {
            onInteract?.();
          }
          break;
        default:
          break;
      }
    };

    const handleKeyUp = (event) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keysRef.current.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keysRef.current.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keysRef.current.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keysRef.current.right = false;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          keysRef.current.run = false;
          break;
        default:
          break;
      }
    };

    const handleBlur = () => {
      keysRef.current.forward = false;
      keysRef.current.backward = false;
      keysRef.current.left = false;
      keysRef.current.right = false;
      keysRef.current.run = false;
      keysRef.current.jumpPressed = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [onInteract]);

  return keysRef;
}
