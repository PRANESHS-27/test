import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore, worldRuntime } from '../../store/useGameStore';

export function CameraController({ reducedMotion }) {
  const { camera, gl } = useThree();
  const yawRef = useRef(0.22);
  const pitchRef = useRef(0.46);
  const distRef = useRef(13.5);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const lookTargetRef = useRef(new THREE.Vector3(worldRuntime.x, 1.4, worldRuntime.z));

  useEffect(() => {
    const dom = gl.domElement;

    const handlePointerDown = (event) => {
      if (event.button !== 0 && event.button !== 2) return;
      draggingRef.current = true;
      lastPointerRef.current = { x: event.clientX, y: event.clientY };
    };

    const handlePointerMove = (event) => {
      if (!draggingRef.current) return;
      const dx = event.clientX - lastPointerRef.current.x;
      const dy = event.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: event.clientX, y: event.clientY };

      yawRef.current -= dx * 0.0055;
      pitchRef.current = THREE.MathUtils.clamp(pitchRef.current + dy * 0.0045, 0.18, 1.15);
    };

    const handlePointerUp = () => {
      draggingRef.current = false;
    };

    const handleWheel = (event) => {
      distRef.current = THREE.MathUtils.clamp(distRef.current + event.deltaY * 0.01, 7.5, 28);
    };

    const handleContextMenu = (event) => event.preventDefault();

    dom.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    dom.addEventListener('wheel', handleWheel, { passive: true });
    dom.addEventListener('contextmenu', handleContextMenu);

    return () => {
      dom.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      dom.removeEventListener('wheel', handleWheel);
      dom.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [gl]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const hasStarted = useGameStore.getState().hasStarted;

    if (!hasStarted && !reducedMotion) {
      yawRef.current += delta * 0.12;
    }

    worldRuntime.cameraYaw = yawRef.current;

    const desiredTargetX = worldRuntime.x;
    const desiredTargetY = worldRuntime.y + 1.45;
    const desiredTargetZ = worldRuntime.z;

    lookTargetRef.current.lerp(
      new THREE.Vector3(desiredTargetX, desiredTargetY, desiredTargetZ),
      Math.min(1, delta * 9)
    );

    const effectiveDist = hasStarted ? distRef.current : 21;
    const horizDist = Math.cos(pitchRef.current) * effectiveDist;
    const vertDist = Math.sin(pitchRef.current) * effectiveDist;

    const desiredCamX = lookTargetRef.current.x + Math.sin(yawRef.current) * horizDist;
    const desiredCamY = lookTargetRef.current.y + vertDist;
    const desiredCamZ = lookTargetRef.current.z + Math.cos(yawRef.current) * horizDist;

    camera.position.lerp(
      new THREE.Vector3(desiredCamX, desiredCamY, desiredCamZ),
      Math.min(1, delta * 8)
    );
    camera.lookAt(lookTargetRef.current);
  });

  return null;
}
