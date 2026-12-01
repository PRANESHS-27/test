export const homeLab = {
  title: 'Personal Networking & Cybersecurity Home Lab',
  overview:
    'Isolated Windows-hosted virtualization workspace built with Oracle VirtualBox and Kali Linux to study networking fundamentals, Linux inspection, and traffic behavior safely.',
  objective:
    'Develop command-line mastery across interface state, IPv4 routing, ARP/neighbour tables, socket auditing, and protocol behavior inside isolated VMs before progressing to packet captures and multi-VM firewall exercises.',
  githubUrl: 'https://github.com/PRANESHS-27/networking-cybersecurity-portfolio',
  specs: [
    { label: 'Host Machine', value: 'Windows · Intel Core i5-1235U (12th Gen) · 16 GB RAM' },
    { label: 'Hypervisor', value: 'Oracle VirtualBox 7.2.22 · Storage at E:\\Cybersecurity-Lab\\' },
    { label: 'Guest OS', value: 'Kali GNU/Linux Rolling 2026.3 (3 GB RAM · 2 CPU cores)' },
    { label: 'Network Mode', value: 'VirtualBox NAT · eth0 10.0.2.15/24 · Gateway 10.0.2.2' },
    { label: 'CLI Utilities', value: 'ip addr, ip route, ip neigh, ss -tuln, ss -tunap, ping' },
  ],
  cliLog: [
    { cmd: 'ip -br addr', out: 'lo UNKNOWN 127.0.0.1/8  |  eth0 UP 10.0.2.15/24' },
    { cmd: 'ip route', out: 'default via 10.0.2.2 dev eth0 proto dhcp src 10.0.2.15 metric 100' },
    { cmd: 'ip neigh', out: '10.0.2.2 dev eth0 lladdr 52:54:00:12:35:00 REACHABLE / STALE' },
    { cmd: 'ss -tuln', out: '0 listening TCP/UDP sockets exposed (minimal attack surface verified)' },
    { cmd: 'ss -tunap', out: 'udp ESTAB 10.0.2.15%eth0:68 -> 10.0.2.2:67 (DHCP client lease)' },
    { cmd: 'ping -c 4 10.0.2.2', out: '4 transmitted, 4 received, 0% packet loss (avg 1.066 ms)' },
    { cmd: 'ping -c 4 8.8.8.8', out: 'Day 02 observation: 4 transmitted, 2 received, +1 DUP!, 50% packet loss' },
  ],
  screenshots: [
    {
      id: 'homelab-interface-routing',
      title: 'Interface & Routing Table (ip addr, ip route)',
      caption: 'Kali Linux eth0 UP state, 10.0.2.15/24 DHCP lease, and default route via 10.0.2.2.',
      webp: '/labs/day-02/day-02-interface-routing.webp',
      fallback: '/labs/day-02/day-02-interface-routing.png',
      width: 1918,
      height: 973,
    },
    {
      id: 'homelab-ping-diagnostics',
      title: 'Gateway & External Ping Diagnostics',
      caption: 'Gateway 10.0.2.2 responded with 0% packet loss while external 8.8.8.8 showed 50% loss and +1 DUP.',
      webp: '/labs/day-02/day-02-ping-diagnostics.webp',
      fallback: '/labs/day-02/day-02-ping-diagnostics.png',
      width: 1787,
      height: 880,
    },
    {
      id: 'homelab-sockets-neighbor',
      title: 'Active Sockets & Neighbour Cache (ss -tunap, ip neigh)',
      caption: 'Observed UDP DHCP port 68->67 communication and gateway MAC 52:54:00:12:35:00.',
      webp: '/labs/day-02/day-02-sockets-neighbor.webp',
      fallback: '/labs/day-02/day-02-sockets-neighbor.png',
      width: 1912,
      height: 946,
    },
  ],
};

export const practicalLabs = [
  {
    id: 'nat-icmp-troubleshooting',
    title: 'NAT External Connectivity & Duplicate ICMP Troubleshooting',
    category: 'Networking',
    status: 'In Progress',
    tools: ['Kali Linux', 'VirtualBox NAT', 'ping', 'ip route', 'ss -tunap'],
    description:
      'Investigating why external pings to 8.8.8.8 showed 50% packet loss and +1 DUP! inside Kali Linux while the VirtualBox NAT gateway 10.0.2.2 stayed at 0% loss.',
    githubUrl:
      'https://github.com/PRANESHS-27/networking-cybersecurity-portfolio/tree/main/01-complete-network-security-lab',
  },
  {
    id: 'wireshark-packet-analysis',
    title: 'Wireshark Packet Capture, DNS/DHCP & TCP Handshake Analysis',
    category: 'Networking',
    status: 'Planned',
    tools: ['Wireshark', 'tcpdump', 'Kali Linux'],
    description:
      'Capture live frames inside VirtualBox to trace TCP 3-way handshakes, port numbers, DNS resolution queries, and DHCP DORA exchanges.',
    githubUrl: 'https://github.com/PRANESHS-27/networking-cybersecurity-portfolio',
  },
  {
    id: 'firewall-authorized-scan',
    title: 'Isolated Virtual Network, Host Firewall & Authorized Scanning Lab',
    category: 'Cybersecurity',
    status: 'Planned',
    tools: ['VirtualBox Host-Only Network', 'ufw / iptables', 'nmap (authorized local VM only)'],
    description:
      'Configure an isolated host-only subnet with local test VMs to practice host firewall rules, authorized port scanning, and socket/log inspection.',
    githubUrl: 'https://github.com/PRANESHS-27/networking-cybersecurity-portfolio',
  },
];
