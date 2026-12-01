export const projects = [
  {
    id: 'netpulse',
    shortName: 'NetPulse',
    category: 'Networking',
    name: 'NetPulse — Browser Network Speed & Telemetry Tool',
    badge: 'Networking & Diagnostics',
    accent: '#22d3ee',
    problem:
      'Standard speed tests hide raw timing samples and break local upload measurements when browser CORS policies reject cross-origin streams.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Python', 'Vercel Serverless API'],
    summary:
      'Zero-dependency browser network benchmark measuring download, upload, latency, and jitter with live SVG telemetry and serverless CORS fallback.',
    implementation: [
      'Runs 10 HEAD-style fetch probes to compute median latency (ping) and mean jitter delta.',
      'Streams multi-tier download payloads over an ~8 s window using the 75th percentile of latter-half samples to avoid TCP ramp-up skew.',
      'Streams 6 x 512 KB XHR upload chunks to Cloudflare endpoints, falling back to a local Python CORS server (server.py) or Vercel serverless /api/upload.',
    ],
    results: [
      'Live SVG dial, throughput chart, and raw sample log with zero npm runtime dependencies.',
      'Deploys cleanly to Vercel with a serverless upload endpoint and no-cache headers.',
    ],
    githubUrl: 'https://github.com/PRANESHS-27/NetPulse',
    repoLabel: 'PRANESHS-27/NetPulse',
  },
  {
    id: 'livetrace',
    shortName: 'LiveTrace',
    category: 'Cybersecurity',
    name: 'LiveTrace — Evidence-Driven Vulnerability Intelligence',
    badge: 'Security Engineering',
    accent: '#34d399',
    problem:
      'Conventional vulnerability scanners run wasteful full-host rescans on minor changes or allow unverified manual closure of security findings.',
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL / SQLite', 'React', 'TypeScript', 'WebSockets', 'Docker', 'pytest'],
    summary:
      'Centralized vulnerability intelligence platform tracking cryptographic dependencies between digital assets, NVD/CISA KEV feeds, and evidence hashes.',
    implementation: [
      'Maintains a Directed Evidence Dependency Graph (DAG) linking assets, software packages, CVEs, and assessment hashes.',
      'Selectively invalidates only impacted assessments as STALE / REVERIFICATION_REQUIRED when software or advisory state changes.',
      'Enforces multi-tenant isolation and requires fresh verified evidence or signed exceptions before closing findings.',
    ],
    results: [
      '7 automated pytest acceptance tests covering empty-install purity, deduplication, selective invalidation, scan load reduction, closure enforcement, and tenant isolation.',
      'Includes benchmark evaluation and a lightweight Python telemetry agent.',
    ],
    githubUrl: 'https://github.com/PRANESHS-27',
    repoLabel: 'PRANESHS-27 (Local Workspace)',
  },
  {
    id: 'vuln-registry',
    shortName: 'VulnWatch',
    category: 'Cybersecurity',
    name: 'VulnWatch & Institutional Vulnerability Registry',
    badge: 'Vulnerability Management',
    accent: '#38bdf8',
    problem:
      'Security teams struggle to correlate NVD and CISA KEV advisories against institutional asset exposure and department criticality in real time.',
    technologies: ['Python', 'FastAPI / Flask', 'PostgreSQL / SQLite', 'SQLAlchemy', 'ChromaDB', 'Docker', 'React'],
    summary:
      'Vulnerability registry aggregating NVD & CISA KEV feeds with SBOM SHA-256 hashing, Institutional Risk Scoring (IRS), and natural-language querying.',
    implementation: [
      'Ingests NVD & CISA KEV catalogs (219,655+ CVEs across 144 vendors indexed in resume milestone build).',
      'Computes deterministic SHA-256 SBOM hashes and contextual Institutional Risk Scores weighting department criticality, public/intranet exposure, and calendar mode.',
      'Translates natural-language security prompts into safe read-only SQL queries and semantic vector lookups with RBAC.',
    ],
    results: [
      'Automated validation suite passing (39 automated backend/pipeline tests in resume milestone build).',
      'Containerized architecture with scheduler, database init, and PDF/CSV reporting support.',
    ],
    githubUrl: 'https://github.com/PRANESHS-27/miniproject123',
    repoLabel: 'PRANESHS-27/miniproject123',
  },
  {
    id: 'resqai',
    shortName: 'ResQAI',
    category: 'Data & Systems',
    name: 'ResQAI — Pan-India Flood Intelligence & Relief Routing',
    badge: 'Hackathon / Systems',
    accent: '#fbbf24',
    problem:
      'Disaster relief coordinators need unified telemetry, hazard mapping, and route optimization when flood disruptions block road networks.',
    technologies: ['Python', 'Streamlit', 'MongoDB Atlas', 'scikit-learn', 'Folium', 'Plotly', 'NetworkX'],
    summary:
      'Geospatial hazard analytics and topological relief-corridor planner built with MongoDB Atlas, Folium, Plotly, and NetworkX.',
    implementation: [
      'Normalizes regional telemetry schemas on MongoDB Atlas for nationwide flood-prone sector queries.',
      'Renders interactive Folium maps and Plotly analytical views for situational monitoring.',
      'Applies NetworkX graph algorithms to evaluate road network topologies and optimal relief paths.',
    ],
    results: [
      'End-to-end prototype combining database ingestion, ML risk modeling, and topological graph routing.',
    ],
    githubUrl: 'https://github.com/PRANESHS-27/hack_1',
    repoLabel: 'PRANESHS-27/hack_1',
  },
];
