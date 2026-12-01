import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../../store/useGameStore';
import { LandmarkSignBoard } from '../Game/SignTexture';

export function NetworkCity({ reducedMotion }) {
  const pulseRef = useRef(null);
  const openPanel = useGameStore((s) => s.openPanel);
  const isNear = useGameStore((s) => s.nearbyInteractable?.id === 'zone-network-city');

  useFrame(({ clock }) => {
    if (reducedMotion || !pulseRef.current) return;
    pulseRef.current.rotation.y = clock.getElapsedTime() * 0.65;
  });

  const handleOpen = (e) => {
    e.stopPropagation();
    openPanel({ type: 'network', zoneId: 'network-city' });
  };

  return (
    <group position={[-24, 0, -4]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[15, 0.16, 15]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.8, 6.2, 32]} />
        <meshBasicMaterial color={isNear ? '#0369a1' : '#0284c7'} />
      </mesh>

      <group onClick={handleOpen}>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.0, 2.3, 3.0, 8]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
        </mesh>
        <mesh position={[0, 3.15, 0]}>
          <cylinderGeometry args={[1.65, 1.85, 0.3, 8]} />
          <meshStandardMaterial color="#0284c7" emissive="#0369a1" emissiveIntensity={0.35} />
        </mesh>

        {[
          [-1.3, -1.3],
          [1.3, -1.3],
          [-1.3, 1.3],
          [1.3, 1.3],
        ].map(([ax, az], idx) => (
          <group key={idx} position={[ax, 3.3, az]}>
            <mesh position={[0, 0.95, 0]} castShadow>
              <cylinderGeometry args={[0.07, 0.1, 1.9, 6]} />
              <meshStandardMaterial color="#27272a" metalness={0.4} />
            </mesh>
            <mesh position={[0, 1.95, 0]}>
              <sphereGeometry args={[0.16, 8, 8]} />
              <meshStandardMaterial color="#0284c7" />
            </mesh>
          </group>
        ))}

        <mesh ref={pulseRef} position={[0, 4.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.2, 0.06, 8, 28]} />
          <meshStandardMaterial color="#0284c7" />
        </mesh>

        <LandmarkSignBoard
          title="02 · NETWORK CITY"
          subtitle="TCP/IP · ROUTING · DHCP · ARP"
          accent="#0284c7"
          position={[0, 6.2, 0]}
          width={5.0}
          height={1.55}
        />
      </group>

      <group position={[-4, 0, -4]}>
        <mesh position={[0, 1.6, 0]} castShadow>
          <boxGeometry args={[1.8, 3.2, 1.5]} />
          <meshStandardMaterial color="#27272a" roughness={0.5} />
        </mesh>
        {[0.8, 1.35, 1.9, 2.45].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0.77]}>
            <boxGeometry args={[1.3, 0.14, 0.05]} />
            <meshBasicMaterial color={idx % 2 === 0 ? '#0ea5e9' : '#10b981'} />
          </mesh>
        ))}
      </group>

      {[
        [4.5, -3.5],
        [4.5, 3.5],
      ].map(([cx, cz], idx) => (
        <group key={idx} position={[cx, 0, cz]}>
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[1.7, 0.14, 1.1]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0, 1.1, -0.2]} castShadow>
            <boxGeometry args={[1.1, 0.72, 0.08]} />
            <meshStandardMaterial color="#18181b" />
          </mesh>
          <mesh position={[0, 1.1, -0.15]}>
            <planeGeometry args={[0.96, 0.58]} />
            <meshBasicMaterial color="#0284c7" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
