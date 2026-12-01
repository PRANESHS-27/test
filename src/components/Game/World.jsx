import { AchievementHall } from '../worlds/AchievementHall';
import { ExitTerminal } from '../worlds/ExitTerminal';
import { LinuxLab } from '../worlds/LinuxLab';
import { NetworkCity } from '../worlds/NetworkCity';
import { ProjectIsland } from '../worlds/ProjectIsland';
import { SecurityCenter } from '../worlds/SecurityCenter';
import { WelcomePlaza } from '../worlds/WelcomePlaza';
import { WorldObjects } from './WorldObjects';

export function World({ reducedMotion }) {
  return (
    <group>
      {/* Daylight Meadow-Stone Architectural Diorama Terrain */}
      <mesh position={[0, -0.5, -2]} receiveShadow>
        <boxGeometry args={[98, 1.0, 96]} />
        <meshStandardMaterial color="#d8e6de" roughness={0.85} />
      </mesh>

      {/* Warm Terracotta-Slate Diorama Base Trim */}
      <mesh position={[0, -1.25, -2]}>
        <boxGeometry args={[101, 0.6, 99]} />
        <meshStandardMaterial color="#334155" roughness={0.9} />
      </mesh>

      {/* Subtle Architectural Ground Grid */}
      <gridHelper args={[96, 32, '#9fb7aa', '#bdd0c5']} position={[0, 0.01, -2]} />

      <WorldObjects reducedMotion={reducedMotion} />

      <WelcomePlaza reducedMotion={reducedMotion} />
      <NetworkCity reducedMotion={reducedMotion} />
      <LinuxLab />
      <SecurityCenter reducedMotion={reducedMotion} />
      <ProjectIsland />
      <AchievementHall />
      <ExitTerminal />
    </group>
  );
}
