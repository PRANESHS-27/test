import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { CameraController } from './CameraController';
import { Character } from './Character';
import { Lighting } from './Lighting';
import { World } from './World';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function GameCanvas({ keysRef, reducedMotion, soundFx, fallback }) {
  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div className="canvas-viewport" role="region" aria-label="Interactive 3D Cybersecurity World">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [4, 9, 20], fov: 48, near: 0.2, far: 220 }}
          fallback={fallback}
        >
          <Suspense fallback={null}>
            <Lighting />
            <World reducedMotion={reducedMotion} />
            <Character keysRef={keysRef} reducedMotion={reducedMotion} soundFx={soundFx} />
            <CameraController reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
