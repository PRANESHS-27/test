import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { GameCanvas } from './components/Game/GameCanvas';
import { HUD } from './components/UI/HUD';
import { InformationPanel } from './components/UI/InformationPanel';
import { InteractionPrompt } from './components/UI/InteractionPrompt';
import { MainMenu } from './components/UI/MainMenu';
import { ResumeView } from './components/UI/ResumeView';
import { useKeyboardControls } from './hooks/useKeyboardControls';
import { useSoundFx } from './hooks/useSoundFx';
import { useGameStore } from './store/useGameStore';

export default function App() {
  const viewMode = useGameStore((s) => s.viewMode);
  const openPanel = useGameStore((s) => s.openPanel);
  const soundFx = useSoundFx();

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const handleInteract = useCallback(() => {
    const nearby = useGameStore.getState().nearbyInteractable;
    if (!nearby) return;
    soundFx.playInteract();
    openPanel({
      type: nearby.panelType,
      projectId: nearby.projectId,
      zoneId: nearby.zoneId,
    });
  }, [openPanel, soundFx]);

  const keysRef = useKeyboardControls({ onInteract: handleInteract });

  return (
    <MotionConfig reducedMotion="user">
      {viewMode === 'resume' ? (
        <ResumeView />
      ) : (
        <div className="world-viewport-shell">
          <GameCanvas
            keysRef={keysRef}
            reducedMotion={reducedMotion}
            soundFx={soundFx}
            fallback={<ResumeView isWebGLFallback />}
          />
          <HUD onInteract={handleInteract} />
          <InteractionPrompt onInteract={handleInteract} />
          <MainMenu />
          <InformationPanel />
        </div>
      )}
    </MotionConfig>
  );
}
