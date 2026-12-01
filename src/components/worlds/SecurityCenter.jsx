import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../../store/useGameStore';
import { LandmarkSignBoard } from '../Game/SignTexture';

export function SecurityCenter({ reducedMotion }) {
  const radarRef = useRef(null);
  const openPanel = useGameStore((s) => s.openPanel);
  const isNear = useGameStore((s) => s.nearbyInteractable?.id === 'zone-security-center');

  useFrame((_, rawDelta) => {
    if (reducedMotion || !radarRef.current) return;
    radarRef.current.rotation.y += Math.min(rawDelta, 0.05) * 1.1;
  });

  const handleOpen = (e) => {
    e.stopPropagation();
    openPanel({ type: 'security', zoneId: 'security-center' });
  };

  return (
    <group position={[2, 0, -32]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[7.8, 8.2, 0.16, 8]} />
        <meshStandardMaterial color="#faf8f5" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.9, 6.28, 32]} />
        <meshBasicMaterial color={isNear ? '#10b981' : '#0f766e'} />
      </mesh>

      <group onClick={handleOpen}>
        <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.5, 2.9, 2.8, 8]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.45} />
        </mesh>
        <mesh position={[0, 3.2, 0]} castShadow>
          <cylinderGeometry args={[1.6, 2.1, 1.0, 8]} />
          <meshStandardMaterial color="#27272a" roughness={0.4} />
        </mesh>
        <mesh position={[0, 2.85, 0]}>
          <cylinderGeometry args={[2.35, 2.35, 0.2, 8]} />
          <meshStandardMaterial color="#0f766e" />
        </mesh>

        <group ref={radarRef} position={[0, 4.15, 0]}>
          <mesh position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.2, 0.7, 6]} />
            <meshStandardMaterial color="#475569" metalness={0.5} />
          </mesh>
          <mesh position={[0.45, 0.7, 0]} rotation={[0, 0, -0.5]} castShadow>
            <coneGeometry args={[0.75, 0.45, 10, 1, true]} />
            <meshStandardMaterial color="#0f766e" side={2} roughness={0.4} />
          </mesh>
        </group>

        <LandmarkSignBoard
          title="04 · SECURITY CENTER"
          subtitle="SOC · WIRESHARK · FIREWALL TRACKS"
          accent="#0f766e"
          position={[0, 6.4, 0]}
          width={5.4}
          height={1.55}
        />
      </group>

      {[-4.6, 4.6].map((fx) => (
        <group key={fx} position={[fx, 0, 3.2]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[1.8, 1.8, 0.45]} />
            <meshStandardMaterial color="#27272a" />
          </mesh>
          <mesh position={[0, 1.1, 0.24]}>
            <boxGeometry args={[1.4, 0.18, 0.04]} />
            <meshBasicMaterial color="#10b981" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
