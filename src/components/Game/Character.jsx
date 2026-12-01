import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  PROJECT_KIOSKS,
  SOLID_OBSTACLES,
  SPAWN_POINT,
  WORLD_BOUNDS,
  WORLD_ZONES,
} from '../../data/worldConfig';
import { useGameStore, worldRuntime } from '../../store/useGameStore';

function resolveCollisions(x, z) {
  let nx = THREE.MathUtils.clamp(x, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
  let nz = THREE.MathUtils.clamp(z, WORLD_BOUNDS.minZ, WORLD_BOUNDS.maxZ);
  const playerRadius = 0.65;

  for (const obs of SOLID_OBSTACLES) {
    const dx = nx - obs.x;
    const dz = nz - obs.z;
    const minDist = obs.r + playerRadius;
    const distSq = dx * dx + dz * dz;
    if (distSq < minDist * minDist && distSq > 0.00001) {
      const dist = Math.sqrt(distSq);
      const push = (minDist - dist) / dist;
      nx += dx * push;
      nz += dz * push;
    }
  }
  return [nx, nz];
}

export function Character({ keysRef, reducedMotion, soundFx }) {
  const groupRef = useRef(null);
  const bodyRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftLegRef = useRef(null);
  const rightLegRef = useRef(null);
  const shadowRef = useRef(null);

  const velYRef = useRef(0);
  const lastJumpSeqRef = useRef(0);
  const lastTeleportSeqRef = useRef(0);
  const walkCycleRef = useRef(0);

  const hasStarted = useGameStore((state) => state.hasStarted);
  const isPaused = useGameStore((state) => state.isPaused);
  const activePanel = useGameStore((state) => state.activePanel);
  const teleportRequest = useGameStore((state) => state.teleportRequest);

  useEffect(() => {
    if (!teleportRequest || teleportRequest.seq === lastTeleportSeqRef.current) return;
    lastTeleportSeqRef.current = teleportRequest.seq;
    const [cx, cz] = resolveCollisions(teleportRequest.x, teleportRequest.z);
    worldRuntime.x = cx;
    worldRuntime.z = cz;
    worldRuntime.y = 0;
    velYRef.current = 0;
    worldRuntime.isGrounded = true;
  }, [teleportRequest]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const group = groupRef.current;
    if (!group) return;

    const store = useGameStore.getState();
    const canMove = hasStarted && !isPaused && !activePanel && store.viewMode === 'world';

    let moveX = 0;
    let moveZ = 0;
    let running = false;

    if (canMove) {
      const keys = keysRef.current;
      const mobile = store.mobileInput;

      const forwardAxis =
        (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0) + mobile.forward;
      const rightAxis = (keys.right ? 1 : 0) - (keys.left ? 1 : 0) + mobile.right;
      running = keys.run || mobile.run;

      if (Math.abs(forwardAxis) > 0.01 || Math.abs(rightAxis) > 0.01) {
        const camYaw = worldRuntime.cameraYaw;
        const fwdX = -Math.sin(camYaw);
        const fwdZ = -Math.cos(camYaw);
        const rightX = Math.cos(camYaw);
        const rightZ = -Math.sin(camYaw);

        moveX = fwdX * forwardAxis + rightX * rightAxis;
        moveZ = fwdZ * forwardAxis + rightZ * rightAxis;

        const len = Math.hypot(moveX, moveZ);
        if (len > 1) {
          moveX /= len;
          moveZ /= len;
        }
      }

      const mobileJumped = mobile.jumpSeq !== lastJumpSeqRef.current;
      if (mobileJumped) {
        lastJumpSeqRef.current = mobile.jumpSeq;
      }

      if ((keys.jumpPressed || mobileJumped) && worldRuntime.isGrounded) {
        velYRef.current = 9.2;
        worldRuntime.isGrounded = false;
        soundFx?.playJump();
      }
      keys.jumpPressed = false;
    }

    const speed = running ? 13.5 : 7.8;
    const isMoving = canMove && (Math.abs(moveX) > 0.02 || Math.abs(moveZ) > 0.02);

    if (isMoving) {
      const targetX = worldRuntime.x + moveX * speed * delta;
      const targetZ = worldRuntime.z + moveZ * speed * delta;
      const [rx, rz] = resolveCollisions(targetX, targetZ);
      worldRuntime.x = rx;
      worldRuntime.z = rz;

      const targetYaw = Math.atan2(moveX, moveZ);
      let diff = targetYaw - worldRuntime.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      worldRuntime.yaw += diff * Math.min(1, delta * 12);
    }

    // Gravity & jumping arc
    if (!worldRuntime.isGrounded || velYRef.current !== 0) {
      velYRef.current -= 26 * delta;
      worldRuntime.y += velYRef.current * delta;
      if (worldRuntime.y <= 0) {
        worldRuntime.y = 0;
        velYRef.current = 0;
        worldRuntime.isGrounded = true;
      }
    }

    group.position.set(worldRuntime.x, worldRuntime.y, worldRuntime.z);
    group.rotation.y = worldRuntime.yaw;

    worldRuntime.speed = isMoving ? speed : 0;
    worldRuntime.isRunning = isMoving && running;
    worldRuntime.moveState = !worldRuntime.isGrounded
      ? 'jump'
      : isMoving
      ? running
        ? 'run'
        : 'walk'
      : 'idle';

    // Articulated character limb animations
    if (reducedMotion || isPaused) {
      if (leftArmRef.current) leftArmRef.current.rotation.x = 0;
      if (rightArmRef.current) rightArmRef.current.rotation.x = 0;
      if (leftLegRef.current) leftLegRef.current.rotation.x = 0;
      if (rightLegRef.current) rightLegRef.current.rotation.x = 0;
    } else if (!worldRuntime.isGrounded) {
      if (leftArmRef.current) leftArmRef.current.rotation.x = -0.85;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -0.85;
      if (leftLegRef.current) leftLegRef.current.rotation.x = 0.35;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -0.25;
    } else if (isMoving) {
      const rate = running ? 14 : 9.2;
      const amp = running ? 0.78 : 0.48;
      walkCycleRef.current += delta * rate;
      const swing = Math.sin(walkCycleRef.current) * amp;
      if (leftArmRef.current) leftArmRef.current.rotation.x = swing;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -swing;
      if (leftLegRef.current) leftLegRef.current.rotation.x = -swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = swing;
      if (bodyRef.current) {
        bodyRef.current.position.y = Math.abs(Math.sin(walkCycleRef.current)) * 0.08;
        bodyRef.current.rotation.x = running ? 0.14 : 0.05;
      }
    } else {
      walkCycleRef.current += delta * 2.2;
      const idleSwing = Math.sin(walkCycleRef.current) * 0.04;
      if (leftArmRef.current) leftArmRef.current.rotation.x = idleSwing;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -idleSwing;
      if (leftLegRef.current) leftLegRef.current.rotation.x = 0;
      if (rightLegRef.current) rightLegRef.current.rotation.x = 0;
      if (bodyRef.current) {
        bodyRef.current.position.y = Math.sin(walkCycleRef.current) * 0.03;
        bodyRef.current.rotation.x = 0;
      }
    }

    if (shadowRef.current) {
      const s = Math.max(0.45, 1 - worldRuntime.y * 0.16);
      shadowRef.current.scale.set(s, s, 1);
      shadowRef.current.position.set(worldRuntime.x, 0.03 - worldRuntime.y, worldRuntime.z);
    }

    // Proximity detection (updates store only when active zone or nearby interactable changes)
    let closestZone = null;
    let closestZoneDist = Infinity;
    for (const zone of WORLD_ZONES) {
      const d = Math.hypot(
        worldRuntime.x - zone.position[0],
        worldRuntime.z - zone.position[2]
      );
      if (d <= zone.zoneRadius && d < closestZoneDist) {
        closestZone = zone;
        closestZoneDist = d;
      }
    }
    if (closestZone && closestZone.id !== store.activeZoneId) {
      const wasNew = !store.discoveredZones.includes(closestZone.id);
      store.setActiveZone(closestZone.id);
      if (wasNew) soundFx?.playDiscover();
    }

    let nextInteract = null;
    let bestInteractDist = Infinity;

    for (const kiosk of PROJECT_KIOSKS) {
      const d = Math.hypot(
        worldRuntime.x - kiosk.position[0],
        worldRuntime.z - kiosk.position[2]
      );
      if (d <= kiosk.radius && d < bestInteractDist) {
        bestInteractDist = d;
        nextInteract = {
          id: kiosk.id,
          label: `Inspect ${kiosk.label}`,
          panelType: 'project-single',
          projectId: kiosk.projectId,
          zoneId: 'project-island',
        };
      }
    }

    if (!nextInteract) {
      for (const zone of WORLD_ZONES) {
        const d = Math.hypot(
          worldRuntime.x - zone.interactPosition[0],
          worldRuntime.z - zone.interactPosition[2]
        );
        if (d <= zone.interactRadius && d < bestInteractDist) {
          bestInteractDist = d;
          nextInteract = {
            id: `zone-${zone.id}`,
            label: zone.promptLabel,
            panelType: zone.panelType,
            zoneId: zone.id,
          };
        }
      }
    }

    store.setNearbyInteractable(nextInteract);
  });

  return (
    <group ref={groupRef} position={[SPAWN_POINT.x, 0, SPAWN_POINT.z]}>
      <group ref={bodyRef}>
        {/* Head & Amber Cyber Visor */}
        <mesh position={[0, 1.56, 0]} castShadow>
          <boxGeometry args={[0.52, 0.5, 0.5]} />
          <meshStandardMaterial color="#fafaf9" roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.58, 0.24]}>
          <boxGeometry args={[0.42, 0.18, 0.06]} />
          <meshStandardMaterial color="#fb923c" emissive="#ea580c" emissiveIntensity={0.95} />
        </mesh>

        {/* Torso */}
        <mesh position={[0, 1.0, 0]} castShadow>
          <boxGeometry args={[0.58, 0.64, 0.36]} />
          <meshStandardMaterial color="#ea580c" roughness={0.45} metalness={0.15} />
        </mesh>
        <mesh position={[0, 1.08, 0.19]}>
          <boxGeometry args={[0.28, 0.14, 0.04]} />
          <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.9} />
        </mesh>

        {/* Network Tech Backpack */}
        <mesh position={[0, 1.04, -0.24]} castShadow>
          <boxGeometry args={[0.38, 0.46, 0.18]} />
          <meshStandardMaterial color="#27272a" roughness={0.45} />
        </mesh>
        <mesh position={[0.1, 1.38, -0.24]}>
          <cylinderGeometry args={[0.02, 0.02, 0.28, 6]} />
          <meshStandardMaterial color="#64748b" metalness={0.6} />
        </mesh>
        <mesh position={[0.1, 1.54, -0.24]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={1.2} />
        </mesh>

        {/* Arms */}
        <group position={[-0.38, 1.24, 0]} ref={leftArmRef}>
          <mesh position={[0, -0.24, 0]} castShadow>
            <boxGeometry args={[0.18, 0.54, 0.2]} />
            <meshStandardMaterial color="#f97316" roughness={0.45} />
          </mesh>
        </group>
        <group position={[0.38, 1.24, 0]} ref={rightArmRef}>
          <mesh position={[0, -0.24, 0]} castShadow>
            <boxGeometry args={[0.18, 0.54, 0.2]} />
            <meshStandardMaterial color="#f97316" roughness={0.45} />
          </mesh>
        </group>

        {/* Legs */}
        <group position={[-0.15, 0.68, 0]} ref={leftLegRef}>
          <mesh position={[0, -0.34, 0]} castShadow>
            <boxGeometry args={[0.2, 0.66, 0.22]} />
            <meshStandardMaterial color="#18181b" roughness={0.55} />
          </mesh>
        </group>
        <group position={[0.15, 0.68, 0]} ref={rightLegRef}>
          <mesh position={[0, -0.34, 0]} castShadow>
            <boxGeometry args={[0.2, 0.66, 0.22]} />
            <meshStandardMaterial color="#18181b" roughness={0.55} />
          </mesh>
        </group>
      </group>

      {/* Soft contact shadow disc on ground */}
      <mesh ref={shadowRef} position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 16]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}
