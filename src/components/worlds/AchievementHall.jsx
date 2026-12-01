import { useGameStore } from '../../store/useGameStore';
import { LandmarkSignBoard } from '../Game/SignTexture';

export function AchievementHall() {
  const openPanel = useGameStore((s) => s.openPanel);
  const isNear = useGameStore((s) => s.nearbyInteractable?.id === 'zone-achievement-hall');

  const handleOpen = (e) => {
    e.stopPropagation();
    openPanel({ type: 'achievements', zoneId: 'achievement-hall' });
  };

  return (
    <group position={[24, 0, 8]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[13, 0.16, 12]} />
        <meshStandardMaterial color="#faf8f5" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.2, 5.58, 32]} />
        <meshBasicMaterial color={isNear ? '#d97706' : '#b45309'} />
      </mesh>

      <group onClick={handleOpen}>
        <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.0, 2.4, 2.5, 6]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.45} />
        </mesh>
        <mesh position={[0, 2.75, 0]} castShadow>
          <cylinderGeometry args={[0.9, 1.1, 0.5, 8]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.4} roughness={0.3} />
        </mesh>

        {[-3.6, 0, 3.6].map((cx, idx) => (
          <group key={cx} position={[cx, 0, -3.5]}>
            <mesh position={[0, 1.75, 0]} castShadow>
              <cylinderGeometry args={[0.45, 0.52, 3.5, 8]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
            </mesh>
            <mesh position={[0, 3.65, 0]}>
              <boxGeometry args={[0.85, 0.25, 0.85]} />
              <meshStandardMaterial color={idx === 0 ? '#0f766e' : '#b45309'} />
            </mesh>
          </group>
        ))}

        <LandmarkSignBoard
          title="06 · ACHIEVEMENT HALL"
          subtitle="NPTEL ELITE · COURSEWORK · EVENTS"
          accent="#b45309"
          position={[0, 5.1, 0]}
          width={5.4}
          height={1.55}
        />
      </group>
    </group>
  );
}
