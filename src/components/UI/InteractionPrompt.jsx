import { useGameStore } from '../../store/useGameStore';

export function InteractionPrompt({ onInteract }) {
  const nearby = useGameStore((s) => s.nearbyInteractable);
  const activePanel = useGameStore((s) => s.activePanel);
  const isPaused = useGameStore((s) => s.isPaused);
  const hasStarted = useGameStore((s) => s.hasStarted);

  if (!hasStarted || isPaused || activePanel || !nearby) return null;

  return (
    <div className="interact-prompt-wrap" role="status" aria-live="polite">
      <button type="button" className="interact-prompt-btn" onClick={onInteract}>
        <kbd className="interact-key">E</kbd>
        <span className="interact-label">{nearby.label}</span>
      </button>
    </div>
  );
}
