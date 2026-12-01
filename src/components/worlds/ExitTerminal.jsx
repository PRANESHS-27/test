import { useGameStore } from '../../store/useGameStore';
import { LandmarkSignBoard } from '../Game/SignTexture';

export function ExitTerminal() {
  const openPanel = useGameStore((s) => s.openPanel);
  const isNear = useGameStore((s) => s.nearbyInteractable?.id === 'zone-exit-terminal');

  const handleOpen = (e) => {
    e.stopPropagation();
    openPanel({ type: 'contact', zoneId: 'exit-terminal' });
  };

  return (
    <group position={[4, 0, 24]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[7.4, 7.8, 0.16, 16]} />
        <meshStandardMaterial color="#faf8f5" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.0, 5.38, 32]} />
        <meshBasicMaterial color={isNear ? '#e11d48' : '#be123c'} />
      </mesh>

      <group onClick={handleOpen}>
        {[-2.2, 2.2].map((px) => (
          <mesh key={px} position={[px, 2.0, 0]} castShadow>
            <boxGeometry args={[0.7, 4.0, 0.8]} />
            <meshStandardMaterial color="#27272a" roughness={0.45} />
          </mesh>
        ))}
        <mesh position={[0, 4.2, 0]} castShadow>
          <boxGeometry args={[5.2, 0.65, 0.9]} />
          <meshStandardMaterial color="#f1f5f9" />
        </mesh>
        <mesh position={[0, 2.0, 0]}>
          <planeGeometry args={[3.6, 3.6]} />
          <meshBasicMaterial
            color="#fb7185"
            transparent
            opacity={isNear ? 0.45 : 0.24}
            side={2}
          />
        </mesh>

        <LandmarkSignBoard
          title="07 · EXIT TERMINAL"
          subtitle="GITHUB · LINKEDIN · EMAIL"
          accent="#be123c"
          position={[0, 5.75, 0]}
          width={5.0}
          height={1.55}
        />
      </group>
    </group>
  );
}
