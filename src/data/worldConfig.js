// Single source of truth for the connected 3D Cybersecurity World map,
// zones, teleport destinations, packet links, interactables, and solid obstacles.

export const WORLD_BOUNDS = {
  minX: -46,
  maxX: 46,
  minZ: -46,
  maxZ: 42,
};

export const SPAWN_POINT = {
  x: 0,
  z: 7,
  yaw: Math.PI, // Facing north into Welcome Plaza & main hub
};

export const WORLD_ZONES = [
  {
    id: 'welcome-plaza',
    code: '01',
    name: 'Welcome Plaza',
    shortLabel: '01 · Plaza',
    subtitle: 'Meet Pranesh · About Me',
    color: '#c2410c',
    position: [0, 0, 0],
    spawnOffset: [0, 7],
    interactPosition: [0, 0, -1.6],
    interactRadius: 5.8,
    zoneRadius: 9.5,
    promptLabel: 'Inspect Welcome Plaza (About Pranesh & Education)',
    panelType: 'welcome',
  },
  {
    id: 'network-city',
    code: '02',
    name: 'Network City',
    shortLabel: '02 · Net City',
    subtitle: 'Routers, Switches & Protocols',
    color: '#0284c7',
    position: [-24, 0, -4],
    spawnOffset: [6, 5],
    interactPosition: [-24, 0, -4],
    interactRadius: 6.2,
    zoneRadius: 11,
    promptLabel: 'Inspect Network City Terminal (TCP/IP, Routing & NetPulse)',
    panelType: 'network',
  },
  {
    id: 'linux-lab',
    code: '03',
    name: 'Linux Lab',
    shortLabel: '03 · Linux Lab',
    subtitle: 'VirtualBox & Kali Linux',
    color: '#4338ca',
    position: [-20, 0, -28],
    spawnOffset: [0, 7.5],
    interactPosition: [-20, 0, -28],
    interactRadius: 6.2,
    zoneRadius: 10.5,
    promptLabel: 'Enter VirtualBox & Kali Linux Lab (CLI Logs & Screenshots)',
    panelType: 'linux',
  },
  {
    id: 'security-center',
    code: '04',
    name: 'Security Center',
    shortLabel: '04 · SOC HQ',
    subtitle: 'Cybersecurity & Practical Labs',
    color: '#0f766e',
    position: [2, 0, -32],
    spawnOffset: [0, 8],
    interactPosition: [2, 0, -32],
    interactRadius: 6.5,
    zoneRadius: 11,
    promptLabel: 'Inspect Security Operations Center & Lab Roadmap',
    panelType: 'security',
  },
  {
    id: 'project-island',
    code: '05',
    name: 'Project Island',
    shortLabel: '05 · Projects',
    subtitle: 'Independent Engineering Systems',
    color: '#7c3aed',
    position: [26, 0, -18],
    spawnOffset: [-8.5, 4],
    interactPosition: [26, 0, -18],
    interactRadius: 5.0,
    zoneRadius: 13.5,
    promptLabel: 'Browse All 4 Engineering Projects',
    panelType: 'projects',
  },
  {
    id: 'achievement-hall',
    code: '06',
    name: 'Achievement Hall',
    shortLabel: '06 · Certs',
    subtitle: 'Verified NPTEL & Coursework',
    color: '#b45309',
    position: [24, 0, 8],
    spawnOffset: [-6.5, 4],
    interactPosition: [24, 0, 8],
    interactRadius: 6.0,
    zoneRadius: 10,
    promptLabel: 'View NPTEL Certifications, Coursework & Events',
    panelType: 'achievements',
  },
  {
    id: 'exit-terminal',
    code: '07',
    name: 'Exit Terminal',
    shortLabel: '07 · Contact',
    subtitle: 'GitHub, LinkedIn & Contact',
    color: '#be123c',
    position: [4, 0, 24],
    spawnOffset: [0, -7],
    interactPosition: [4, 0, 24],
    interactRadius: 6.0,
    zoneRadius: 9.5,
    promptLabel: 'Open Exit Terminal (GitHub, LinkedIn & Email)',
    panelType: 'contact',
  },
];

// Individual Project Kiosks standing on Project Island (allow inspecting any single case study up close!)
export const PROJECT_KIOSKS = [
  {
    id: 'kiosk-netpulse',
    projectId: 'netpulse',
    label: 'NetPulse Kiosk',
    color: '#0284c7',
    position: [21, 0, -23],
    radius: 3.4,
  },
  {
    id: 'kiosk-livetrace',
    projectId: 'livetrace',
    label: 'LiveTrace Kiosk',
    color: '#0f766e',
    position: [31, 0, -23],
    radius: 3.4,
  },
  {
    id: 'kiosk-vulnwatch',
    projectId: 'vuln-registry',
    label: 'VulnWatch Kiosk',
    color: '#c2410c',
    position: [21, 0, -13],
    radius: 3.4,
  },
  {
    id: 'kiosk-resqai',
    projectId: 'resqai',
    label: 'ResQAI Kiosk',
    color: '#b45309',
    position: [31, 0, -13],
    radius: 3.4,
  },
];

// Pathways / network data links connecting all 7 districts
export const WORLD_LINKS = [
  { from: [0, 0], to: [-24, -4], color: '#0284c7' },
  { from: [-24, -4], to: [-20, -28], color: '#4338ca' },
  { from: [-20, -28], to: [2, -32], color: '#0f766e' },
  { from: [2, -32], to: [26, -18], color: '#7c3aed' },
  { from: [26, -18], to: [24, 8], color: '#b45309' },
  { from: [24, 8], to: [4, 24], color: '#be123c' },
  { from: [0, 0], to: [2, -32], color: '#0f766e' },
  { from: [0, 0], to: [4, 24], color: '#c2410c' },
  { from: [0, 0], to: [24, 8], color: '#b45309' },
];

// Solid cylinder/box-radius colliders for central landmark pillars so the explorer
// slides smoothly around buildings instead of clipping directly inside monoliths.
export const SOLID_OBSTACLES = [
  { x: 0, z: -2.5, r: 1.8 },     // Welcome Plaza central monument
  { x: -24, z: -4, r: 2.3 },     // Network City core router tower
  { x: -28, z: -8, r: 1.5 },     // Switch rack west
  { x: -20, z: -28, r: 2.4 },    // Linux Lab glass pavilion core
  { x: 2, z: -32, r: 2.6 },      // Security Center SOC core
  { x: 26, z: -18, r: 1.6 },     // Project Island central spire
  { x: 24, z: 8, r: 2.2 },       // Achievement Hall podium
  { x: 4, z: 24, r: 1.9 },       // Exit Terminal gate pillar
];
