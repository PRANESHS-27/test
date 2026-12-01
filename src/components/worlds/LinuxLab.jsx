import { useGameStore } from '../../store/useGameStore';
import { LandmarkSignBoard } from '../Game/SignTexture';

export function LinuxLab() {
  const openPanel = useGameStore((s) => s.openPanel);
  const isNear = useGameStore((s) => s.nearbyInteractable?.id === 'zone-linux-lab');

  const handleOpen = (e) => {
    e.stopPropagation();
    openPanel({ type: 'linux', zoneId: 'linux-lab' });
  };

  return (
    <group position={[-20, 0, -28]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[14, 0.16, 13]} />
        <meshStandardMaterial color="#faf8f5" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.5, 5.9, 32]} />
        <meshBasicMaterial color={isNear ? '#4f46e5' : '#4338ca'} />
      </mesh>

      <group onClick={handleOpen}>
        <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 3.8, 3.6]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.45} />
        </mesh>

        <mesh position={[0, 3.95, 0]} castShadow>
          <boxGeometry args={[4.8, 0.3, 4.0]} />
          <meshStandardMaterial color="#4338ca" />
        </mesh>

        <mesh position={[0, 2.0, 1.84]}>
          <planeGeometry args={[3.2, 1.8]} />
          <meshBasicMaterial color="#18181b" />
        </mesh>
        <mesh position={[-0.5, 2.3, 1.86]}>
          <planeGeometry args={[1.8, 0.16]} />
          <meshBasicMaterial color="#60a5fa" />
        </mesh>
        <mesh position={[-0.2, 1.95, 1.86]}>
          <planeGeometry args={[2.4, 0.12]} />
          <meshBasicMaterial color="#34d399" />
        </mesh>
        <mesh position={[-0.6, 1.65, 1.86]}>
          <planeGeometry args={[1.6, 0.12]} />
          <meshBasicMaterial color="#fb923c" />
        </mesh>

        <LandmarkSignBoard
          title="03 · LINUX LAB"
          subtitle="VIRTUALBOX 7.2 · KALI LINUX 2026.3"
          accent="#4338ca"
          position={[0, 5.5, 0]}
          width={5.2}
          height={1.55}
        />
      </group>

      {[-4.5, 4.5].map((rx) => (
        <group key={rx} position={[rx, 0, -2.5]}>
          <mesh position={[0, 1.4, 0]} castShadow>
            <boxGeometry args={[1.4, 2.8, 1.4]} />
            <meshStandardMaterial color="#27272a" roughness={0.5} />
          </mesh>
          <mesh position={[0, 2.2, 0.72]}>
            <boxGeometry args={[0.9, 0.14, 0.04]} />
            <meshBasicMaterial color="#6366f1" />
          </mesh>
          <mesh position={[0, 1.5, 0.72]}>
            <boxGeometry args={[0.9, 0.14, 0.04]} />
            <meshBasicMaterial color="#10b981" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
