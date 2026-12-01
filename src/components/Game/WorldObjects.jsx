import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLD_LINKS } from '../../data/worldConfig';

const TREE_COORDS = [
  [-9, 8],
  [9, 8],
  [-11, -12],
  [12, -12],
  [-34, 6],
  [-36, -18],
  [-12, -39],
  [16, -38],
  [38, 0],
  [36, 18],
  [-8, 22],
  [18, 25],
  [-28, 16],
];

const LAMP_COORDS = [
  [-5.5, 4.5],
  [5.5, 4.5],
  [-13, -2],
  [-12, -16],
  [14, -18],
  [14, 4],
  [3, 14],
];

function DataRoadSegment({ from, to, color, index, reducedMotion }) {
  const packetRef = useRef(null);

  const { midX, midZ, length, angle } = useMemo(() => {
    const dx = to[0] - from[0];
    const dz = to[1] - from[1];
    return {
      midX: (from[0] + to[0]) * 0.5,
      midZ: (from[1] + to[1]) * 0.5,
      length: Math.hypot(dx, dz),
      angle: Math.atan2(dx, dz),
    };
  }, [from, to]);

  useFrame(({ clock }) => {
    if (reducedMotion || !packetRef.current) return;
    const t = (clock.getElapsedTime() * 0.28 + index * 0.17) % 1;
    packetRef.current.position.set(
      THREE.MathUtils.lerp(from[0], to[0], t),
      0.34,
      THREE.MathUtils.lerp(from[1], to[1], t)
    );
  });

  return (
    <group>
      {/* Crisp Charcoal Asphalt Walkway */}
      <mesh position={[midX, 0.03, midZ]} rotation={[0, angle, 0]} receiveShadow>
        <boxGeometry args={[2.2, 0.05, length]} />
        <meshStandardMaterial color="#334155" roughness={0.82} />
      </mesh>

      {/* Vivid District Fiber Trace */}
      <mesh position={[midX, 0.06, midZ]} rotation={[0, angle, 0]}>
        <boxGeometry args={[0.18, 0.02, length]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* Moving Data Packet */}
      <mesh ref={packetRef} position={[from[0], 0.34, from[1]]} castShadow>
        <boxGeometry args={[0.42, 0.42, 0.42]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} />
      </mesh>
    </group>
  );
}

export function WorldObjects({ reducedMotion }) {
  return (
    <group>
      {WORLD_LINKS.map((link, idx) => (
        <DataRoadSegment
          key={`${link.from.join(',')}-${link.to.join(',')}`}
          from={link.from}
          to={link.to}
          color={link.color}
          index={idx}
          reducedMotion={reducedMotion}
        />
      ))}

      {TREE_COORDS.map(([tx, tz], idx) => (
        <group key={idx} position={[tx, 0, tz]}>
          <mesh position={[0, 0.65, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.24, 1.3, 6]} />
            <meshStandardMaterial color="#78350f" roughness={0.9} />
          </mesh>
          <mesh position={[0, 2.0, 0]} castShadow>
            <coneGeometry args={[1.05, 2.2, 6]} />
            <meshStandardMaterial color={idx % 3 === 0 ? '#ea580c' : '#0d9488'} roughness={0.7} />
          </mesh>
          <mesh position={[0, 3.0, 0]} castShadow>
            <coneGeometry args={[0.72, 1.5, 6]} />
            <meshStandardMaterial color={idx % 3 === 0 ? '#f97316' : '#10b981'} roughness={0.65} />
          </mesh>
        </group>
      ))}

      {LAMP_COORDS.map(([lx, lz], idx) => (
        <group key={idx} position={[lx, 0, lz]}>
          <mesh position={[0, 1.35, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.11, 2.7, 6]} />
            <meshStandardMaterial color="#27272a" metalness={0.4} />
          </mesh>
          <mesh position={[0, 2.8, 0]}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
