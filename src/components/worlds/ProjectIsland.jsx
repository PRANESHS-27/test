import { PROJECT_KIOSKS } from '../../data/worldConfig';
import { useGameStore } from '../../store/useGameStore';
import { LandmarkSignBoard } from '../Game/SignTexture';

export function ProjectIsland() {
  const openPanel = useGameStore((s) => s.openPanel);
  const nearbyId = useGameStore((s) => s.nearbyInteractable?.id);
  const isHubNear = nearbyId === 'zone-project-island';

  return (
    <group>
      <group position={[26, 0, -18]}>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <cylinderGeometry args={[13.6, 13.6, 0.06, 24]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.1, 0]} receiveShadow>
          <cylinderGeometry args={[10.8, 11.4, 0.2, 16]} />
          <meshStandardMaterial color="#faf8f5" roughness={0.65} />
        </mesh>

        <group
          onClick={(e) => {
            e.stopPropagation();
            openPanel({ type: 'projects', zoneId: 'project-island' });
          }}
        >
          <mesh position={[0, 1.6, 0]} castShadow>
            <cylinderGeometry args={[0.9, 1.35, 3.2, 6]} />
            <meshStandardMaterial color="#27272a" roughness={0.4} />
          </mesh>
          <mesh position={[0, 3.4, 0]}>
            <octahedronGeometry args={[0.62, 0]} />
            <meshStandardMaterial color="#7c3aed" emissive="#6d28d9" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[3.8, 4.18, 28]} />
            <meshBasicMaterial color={isHubNear ? '#6d28d9' : '#7c3aed'} />
          </mesh>
          <LandmarkSignBoard
            title="05 · PROJECT ISLAND"
            subtitle="4 INDEPENDENT ENGINEERING SYSTEMS"
            accent="#7c3aed"
            position={[0, 5.4, 0]}
            width={5.4}
            height={1.55}
          />
        </group>
      </group>

      {PROJECT_KIOSKS.map((kiosk) => {
        const isKioskNear = nearbyId === kiosk.id;
        return (
          <group
            key={kiosk.id}
            position={kiosk.position}
            onClick={(e) => {
              e.stopPropagation();
              openPanel({
                type: 'project-single',
                projectId: kiosk.projectId,
                zoneId: 'project-island',
              });
            }}
          >
            <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.65, 1.9, 20]} />
              <meshBasicMaterial
                color={kiosk.color}
                transparent
                opacity={isKioskNear ? 1 : 0.7}
              />
            </mesh>
            <mesh position={[0, 0.95, 0]} castShadow>
              <boxGeometry args={[1.4, 1.9, 1.2]} />
              <meshStandardMaterial color="#f1f5f9" roughness={0.45} />
            </mesh>
            <mesh position={[0, 1.25, 0.62]}>
              <planeGeometry args={[1.05, 0.72]} />
              <meshBasicMaterial color={kiosk.color} />
            </mesh>
            <LandmarkSignBoard
              title={kiosk.label.replace(' Kiosk', '').toUpperCase()}
              subtitle="PRESS [E] TO INSPECT"
              accent={kiosk.color}
              position={[0, 2.75, 0]}
              width={3.1}
              height={1.0}
            />
          </group>
        );
      })}
    </group>
  );
}
