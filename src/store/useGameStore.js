import { create } from 'zustand';
import { WORLD_ZONES } from '../data/worldConfig';

function getInitialRouteState() {
  if (typeof window === 'undefined') {
    return { view: 'world', enter: false, zone: null, panel: null };
  }
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view') === 'resume' ? 'resume' : 'world';
  const enter = params.get('enter') === '1' || Boolean(params.get('zone')) || Boolean(params.get('panel'));
  const zoneId = params.get('zone');
  const zone = WORLD_ZONES.find((z) => z.id === zoneId) || null;
  const panelParam = params.get('panel');
  const panel = panelParam
    ? { type: panelParam, zoneId: zone?.id || undefined }
    : null;
  return { view, enter, zone, panel };
}

const initialRoute = getInitialRouteState();

// Mutable shared physics & camera telemetry updated at 60 FPS inside R3F useFrame
// without triggering React state reconciliation every frame.
export const worldRuntime = {
  x: initialRoute.zone ? initialRoute.zone.position[0] + initialRoute.zone.spawnOffset[0] : 0,
  y: 0,
  z: initialRoute.zone ? initialRoute.zone.position[2] + initialRoute.zone.spawnOffset[1] : 7,
  yaw: Math.PI,
  cameraYaw: Math.PI * 0.08,
  speed: 0,
  isRunning: false,
  isGrounded: true,
  moveState: 'idle', // 'idle' | 'walk' | 'run' | 'jump'
};

export const useGameStore = create((set, get) => ({
  hasStarted: initialRoute.enter || initialRoute.view === 'resume',
  viewMode: initialRoute.view, // 'world' | 'resume'
  isPaused: false,
  soundEnabled: false,
  activeZoneId: initialRoute.zone?.id || 'welcome-plaza',
  discoveredZones: initialRoute.zone
    ? Array.from(new Set(['welcome-plaza', initialRoute.zone.id]))
    : ['welcome-plaza'],
  nearbyInteractable: null, // { id, label, panelType, projectId?, zoneId? }
  activePanel: initialRoute.panel, // { type: string, projectId?: string, zoneId?: string } | null
  teleportRequest: initialRoute.zone
    ? {
        x: initialRoute.zone.position[0] + initialRoute.zone.spawnOffset[0],
        z: initialRoute.zone.position[2] + initialRoute.zone.spawnOffset[1],
        zoneId: initialRoute.zone.id,
        seq: 1,
      }
    : null, // { x, z, zoneId, seq }
  mobileInput: {
    forward: 0,
    right: 0,
    run: false,
    jumpSeq: 0,
  },

  startGame: () =>
    set({
      hasStarted: true,
      viewMode: 'world',
      isPaused: false,
    }),

  openResumeView: () =>
    set({
      hasStarted: true,
      viewMode: 'resume',
      isPaused: false,
      activePanel: null,
    }),

  returnToWorld: () =>
    set({
      hasStarted: true,
      viewMode: 'world',
      isPaused: false,
    }),

  togglePause: () => {
    const state = get();
    if (!state.hasStarted || state.viewMode !== 'world') return;
    if (state.activePanel) {
      set({ activePanel: null });
      return;
    }
    set({ isPaused: !state.isPaused });
  },

  setPaused: (paused) => set({ isPaused: paused }),

  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

  setActiveZone: (zoneId) => {
    const current = get().activeZoneId;
    const discovered = get().discoveredZones;
    const isAlreadyDiscovered = discovered.includes(zoneId);
    if (current === zoneId && isAlreadyDiscovered) return;
    set({
      activeZoneId: zoneId,
      discoveredZones: isAlreadyDiscovered ? discovered : [...discovered, zoneId],
    });
  },

  setNearbyInteractable: (next) => {
    const prev = get().nearbyInteractable;
    if (prev?.id === next?.id) return;
    set({ nearbyInteractable: next });
  },

  openPanel: (panel) => {
    const zoneId = panel?.zoneId;
    const discovered = get().discoveredZones;
    const nextDiscovered =
      zoneId && !discovered.includes(zoneId) ? [...discovered, zoneId] : discovered;

    set({
      activePanel: panel,
      discoveredZones: nextDiscovered,
      isPaused: false,
    });
  },

  closePanel: () => set({ activePanel: null }),

  teleportToZone: (zoneId) => {
    const zone = WORLD_ZONES.find((item) => item.id === zoneId);
    if (!zone) return;
    const tx = zone.position[0] + zone.spawnOffset[0];
    const tz = zone.position[2] + zone.spawnOffset[1];
    const discovered = get().discoveredZones;
    set({
      hasStarted: true,
      viewMode: 'world',
      isPaused: false,
      activePanel: null,
      activeZoneId: zone.id,
      discoveredZones: discovered.includes(zone.id) ? discovered : [...discovered, zone.id],
      teleportRequest: {
        x: tx,
        z: tz,
        zoneId: zone.id,
        seq: Date.now(),
      },
    });
  },

  setMobileAxis: (forward, right) =>
    set((state) => ({
      mobileInput: { ...state.mobileInput, forward, right },
    })),

  setMobileRun: (run) =>
    set((state) => ({
      mobileInput: { ...state.mobileInput, run },
    })),

  triggerMobileJump: () =>
    set((state) => ({
      mobileInput: { ...state.mobileInput, jumpSeq: state.mobileInput.jumpSeq + 1 },
    })),
}));
