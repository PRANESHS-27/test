import { profile } from '../../data/profile';
import { WORLD_ZONES } from '../../data/worldConfig';
import { useGameStore } from '../../store/useGameStore';

export function MainMenu() {
  const hasStarted = useGameStore((s) => s.hasStarted);
  const isPaused = useGameStore((s) => s.isPaused);
  const viewMode = useGameStore((s) => s.viewMode);
  const discoveredZones = useGameStore((s) => s.discoveredZones);
  const startGame = useGameStore((s) => s.startGame);
  const openResumeView = useGameStore((s) => s.openResumeView);
  const teleportToZone = useGameStore((s) => s.teleportToZone);

  if (viewMode !== 'world') return null;
  if (hasStarted && !isPaused) return null;

  return (
    <div
      className="menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="world-menu-title"
    >
      <div className="menu-card">
        <div className="menu-top">
          <span className="world-chip">
            {hasStarted ? 'PAUSED · SIMULATION' : 'INTERACTIVE 3D PORTFOLIO WORLD'}
          </span>
          <span className="progress-chip">
            {discoveredZones.length} / {WORLD_ZONES.length} Zones Discovered
          </span>
        </div>

        <h1 id="world-menu-title" className="menu-title">
          {profile.name} — The Cybersecurity World
        </h1>
        <p className="menu-subtitle">
          {profile.degree} · {profile.college}
        </p>
        <p className="menu-desc">
          Walk through a connected low-poly engineering facility to inspect live VirtualBox &amp;
          Kali Linux documentation, network protocol nodes, security labs, independent software
          projects, and verified NPTEL certifications.
        </p>

        <div className="menu-actions">
          <button type="button" className="btn btn-cyan" onClick={startGame} autoFocus>
            {hasStarted ? 'Resume Exploring' : 'Enter 3D World'}
          </button>
          <button type="button" className="btn btn-outline-light" onClick={openResumeView}>
            Skip to Standard Resume View
          </button>
        </div>

        <div className="controls-grid" aria-label="Keyboard and mouse controls">
          <div className="control-key-item">
            <kbd>W A S D</kbd>
            <span>Walk</span>
          </div>
          <div className="control-key-item">
            <kbd>Shift</kbd>
            <span>Run</span>
          </div>
          <div className="control-key-item">
            <kbd>Space</kbd>
            <span>Jump</span>
          </div>
          <div className="control-key-item">
            <kbd>E</kbd>
            <span>Inspect</span>
          </div>
          <div className="control-key-item">
            <kbd>Drag / Wheel</kbd>
            <span>Camera</span>
          </div>
          <div className="control-key-item">
            <kbd>Esc</kbd>
            <span>Pause</span>
          </div>
        </div>

        <div className="menu-teleport-section">
          <p className="menu-section-label">Quick Teleport to Any District</p>
          <div className="menu-zone-grid">
            {WORLD_ZONES.map((zone) => {
              const visited = discoveredZones.includes(zone.id);
              return (
                <button
                  key={zone.id}
                  type="button"
                  className={`zone-jump-btn ${visited ? 'is-discovered' : ''}`}
                  onClick={() => teleportToZone(zone.id)}
                >
                  <span className="zone-jump-code">{zone.code}</span>
                  <span>{zone.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
