import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../../store/useGameStore';
import { LandmarkSignBoard } from '../Game/SignTexture';

export function WelcomePlaza({ reducedMotion }) {
  const crystalRef = useRef(null);
  const openPanel = useGameStore((s) => s.openPanel);
  const nearbyId = useGameStore((s) => s.nearbyInteractable?.id);
  const isNear = nearbyId === 'zone-welcome-plaza';

  useFrame((_, rawDelta) => {
    if (reducedMotion || !crystalRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    crystalRef.current.rotation.y += delta * 0.9;
    crystalRef.current.position.y = 3.2 + Math.sin(performance.now() * 0.002) * 0.16;
  });

  const handleOpen = (e) => {
    e.stopPropagation();
    openPanel({ type: 'welcome', zoneId: 'welcome-plaza' });
  };

  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[8.4, 8.8, 0.16, 8]} />
        <meshStandardMaterial color="#faf8f5" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.4, 5.8, 32]} />
        <meshBasicMaterial color={isNear ? '#ea580c' : '#c2410c'} />
      </mesh>

      {/* Central Interactive Monument */}
      <group position={[0, 0, -2.5]} onClick={handleOpen}>
        <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.15, 1.5, 1.8, 6]} />
          <meshStandardMaterial color="#27272a" roughness={0.45} />
        </mesh>
        <mesh ref={crystalRef} position={[0, 3.2, 0]} castShadow>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color="#ea580c"
            emissive="#c2410c"
            emissiveIntensity={isNear ? 0.9 : 0.4}
            roughness={0.25}
          />
        </mesh>
        <LandmarkSignBoard
          title="PRANESH S"
          subtitle="01 · WELCOME PLAZA · ABOUT ME"
          accent="#c2410c"
          position={[0, 5.1, 0]}
          width={5.2}
          height={1.6}
        />
      </group>

      {[-3.8, 3.8].map((x) => (
        <group key={x} position={[x, 0, 4.4]}>
          <mesh position={[0, 1.6, 0]} castShadow>
            <boxGeometry args={[0.55, 3.2, 0.55]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.5} />
          </mesh>
          <mesh position={[0, 3.35, 0]}>
            <boxGeometry args={[0.7, 0.22, 0.7]} />
            <meshStandardMaterial color="#ea580c" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
