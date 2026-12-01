import { useEffect, useRef } from 'react';
import { WORLD_BOUNDS, WORLD_LINKS, WORLD_ZONES } from '../../data/worldConfig';
import { useGameStore, worldRuntime } from '../../store/useGameStore';

function mapCoordToSvg(x, z) {
  const normX = (x - WORLD_BOUNDS.minX) / (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX);
  const normZ = (z - WORLD_BOUNDS.minZ) / (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ);
  return {
    cx: 12 + normX * 136,
    cy: 12 + normZ * 136,
  };
}

function MiniMap({ activeZoneId, discoveredZones, onSelectZone }) {
  const playerMarkerRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    const syncPlayer = () => {
      if (playerMarkerRef.current) {
        const { cx, cy } = mapCoordToSvg(worldRuntime.x, worldRuntime.z);
        const deg = (-worldRuntime.yaw * 180) / Math.PI;
        playerMarkerRef.current.setAttribute(
          'transform',
          `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${deg.toFixed(1)})`
        );
      }
      rafId = requestAnimationFrame(syncPlayer);
    };
    rafId = requestAnimationFrame(syncPlayer);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="minimap-card" aria-label="World mini-map and fast travel">
      <div className="minimap-header">
        <span>WORLD RADAR</span>
        <span>
          {discoveredZones.length}/{WORLD_ZONES.length}
        </span>
      </div>
      <svg viewBox="0 0 160 160" className="minimap-svg" role="img" aria-label="District radar map">
        <rect x="2" y="2" width="156" height="156" rx="10" fill="#f3efe8" stroke="#cbd5e1" />

        {WORLD_LINKS.map((link, idx) => {
          const a = mapCoordToSvg(link.from[0], link.from[1]);
          const b = mapCoordToSvg(link.to[0], link.to[1]);
          return (
            <line
              key={idx}
              x1={a.cx}
              y1={a.cy}
              x2={b.cx}
              y2={b.cy}
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          );
        })}

        {WORLD_ZONES.map((zone) => {
          const { cx, cy } = mapCoordToSvg(zone.position[0], zone.position[2]);
          const isCurrent = zone.id === activeZoneId;
          const isDiscovered = discoveredZones.includes(zone.id);
          return (
            <g
              key={zone.id}
              className="minimap-node"
              onClick={() => onSelectZone(zone.id)}
              role="button"
              tabIndex={0}
              aria-label={`Teleport to ${zone.name}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectZone(zone.id);
                }
              }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={isCurrent ? 6.5 : 4.5}
                fill={isDiscovered ? zone.color : '#cbd5e1'}
                stroke="#18181b"
                strokeWidth={isCurrent ? 1.8 : 0.9}
              />
              <text x={cx} y={cy - 8} textAnchor="middle" className="minimap-code">
                {zone.code}
              </text>
            </g>
          );
        })}

        <g ref={playerMarkerRef} transform="translate(80 92)">
          <polygon points="0,-6.5 4.8,5 0,2.5 -4.8,5" fill="#ea580c" stroke="#18181b" strokeWidth="1" />
        </g>
      </svg>
      <p className="minimap-hint">Click node to fast travel</p>
    </div>
  );
}

export function HUD({ onInteract }) {
  const hasStarted = useGameStore((s) => s.hasStarted);
  const viewMode = useGameStore((s) => s.viewMode);
  const activeZoneId = useGameStore((s) => s.activeZoneId);
  const discoveredZones = useGameStore((s) => s.discoveredZones);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const mobileRun = useGameStore((s) => s.mobileInput.run);
  const nearby = useGameStore((s) => s.nearbyInteractable);

  const openResumeView = useGameStore((s) => s.openResumeView);
  const togglePause = useGameStore((s) => s.togglePause);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const teleportToZone = useGameStore((s) => s.teleportToZone);
  const setMobileAxis = useGameStore((s) => s.setMobileAxis);
  const setMobileRun = useGameStore((s) => s.setMobileRun);
  const triggerMobileJump = useGameStore((s) => s.triggerMobileJump);

  if (!hasStarted || viewMode !== 'world') return null;

  const currentZone = WORLD_ZONES.find((z) => z.id === activeZoneId) || WORLD_ZONES[0];

  const handlePadHold = (fwd, right) => () => setMobileAxis(fwd, right);
  const handlePadRelease = () => setMobileAxis(0, 0);

  return (
    <div className="hud-layer">
      <header className="hud-topbar">
        <div className="hud-status-group">
          <span className="hud-brand">PRANESH S</span>
          <div className="hud-zone-badge">
            <span className="hud-zone-dot" style={{ backgroundColor: currentZone.color }} />
            <span>
              {currentZone.code} · {currentZone.name}
            </span>
          </div>
          <span className="hud-progress-pill">
            {discoveredZones.length}/{WORLD_ZONES.length} Discovered
          </span>
        </div>

        <nav className="hud-fast-travel" aria-label="Quick zone teleport">
          {WORLD_ZONES.map((zone) => {
            const active = zone.id === activeZoneId;
            const found = discoveredZones.includes(zone.id);
            return (
              <button
                key={zone.id}
                type="button"
                className={`fast-btn ${active ? 'is-active' : ''} ${found ? 'is-found' : ''}`}
                onClick={() => teleportToZone(zone.id)}
                title={zone.name}
              >
                {zone.shortLabel}
              </button>
            );
          })}
        </nav>

        <div className="hud-actions">
          <button
            type="button"
            className="hud-btn"
            onClick={toggleSound}
            title="Toggle synthesized sound feedback"
          >
            {soundEnabled ? 'Sound: On' : 'Sound: Off'}
          </button>
          <button type="button" className="hud-btn hud-btn-highlight" onClick={openResumeView}>
            Resume View
          </button>
          <button type="button" className="hud-btn" onClick={togglePause}>
            Pause (Esc)
          </button>
        </div>
      </header>

      <div className="hud-bottom">
        <div className="hud-controls-legend" aria-hidden="true">
          <span>
            <kbd>WASD</kbd> Move
          </span>
          <span>
            <kbd>Shift</kbd> Run
          </span>
          <span>
            <kbd>Space</kbd> Jump
          </span>
          <span>
            <kbd>E</kbd> Inspect
          </span>
          <span>Drag Mouse to Orbit</span>
        </div>

        {/* Touch / Mobile D-Pad + Actions (shown cleanly on narrow/touch devices) */}
        <div className="touch-controls" aria-label="Touch movement controls">
          <div className="dpad">
            <button
              type="button"
              className="dpad-btn dpad-up"
              aria-label="Move forward"
              onPointerDown={handlePadHold(1, 0)}
              onPointerUp={handlePadRelease}
              onPointerCancel={handlePadRelease}
              onPointerLeave={handlePadRelease}
            >
              ▲
            </button>
            <button
              type="button"
              className="dpad-btn dpad-left"
              aria-label="Move left"
              onPointerDown={handlePadHold(0, -1)}
              onPointerUp={handlePadRelease}
              onPointerCancel={handlePadRelease}
              onPointerLeave={handlePadRelease}
            >
              ◀
            </button>
            <button
              type="button"
              className="dpad-btn dpad-right"
              aria-label="Move right"
              onPointerDown={handlePadHold(0, 1)}
              onPointerUp={handlePadRelease}
              onPointerCancel={handlePadRelease}
              onPointerLeave={handlePadRelease}
            >
              ▶
            </button>
            <button
              type="button"
              className="dpad-btn dpad-down"
              aria-label="Move backward"
              onPointerDown={handlePadHold(-1, 0)}
              onPointerUp={handlePadRelease}
              onPointerCancel={handlePadRelease}
              onPointerLeave={handlePadRelease}
            >
              ▼
            </button>
          </div>

          <div className="touch-action-stack">
            <button
              type="button"
              className={`touch-action-btn ${mobileRun ? 'is-on' : ''}`}
              onClick={() => setMobileRun(!mobileRun)}
            >
              {mobileRun ? 'Run: On' : 'Run'}
            </button>
            <button type="button" className="touch-action-btn" onClick={triggerMobileJump}>
              Jump
            </button>
            {nearby && (
              <button type="button" className="touch-action-btn is-inspect" onClick={onInteract}>
                Inspect
              </button>
            )}
          </div>
        </div>

        <MiniMap
          activeZoneId={activeZoneId}
          discoveredZones={discoveredZones}
          onSelectZone={teleportToZone}
        />
      </div>
    </div>
  );
}
