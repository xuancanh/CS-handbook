import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Play,
  Radio,
  RotateCcw,
  Send,
  Shield,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type HostId = 'A' | 'B' | 'C' | 'D';
type ScenarioKind = 'idle' | 'cold-arp' | 'cached-fast' | 'aged-cam' | 'vlan-blocked';

interface HostMeta {
  id: HostId;
  name: string;
  ip: string;
  mac: string;
  port: number;
  x: number; // box center x
  y: number; // box center y
  wireX: number; // connection point on host side
  wireY: number;
  swX: number; // connection point on switch side
  swY: number;
}

const HOSTS: Record<HostId, HostMeta> = {
  A: {
    id: 'A',
    name: 'Host A',
    ip: '10.0.1.11',
    mac: 'AA:01',
    port: 1,
    x: 104,
    y: 52,
    wireX: 186,
    wireY: 52,
    swX: 306,
    swY: 96,
  },
  B: {
    id: 'B',
    name: 'Host B',
    ip: '10.0.1.12',
    mac: 'BB:02',
    port: 2,
    x: 104,
    y: 168,
    wireX: 186,
    wireY: 168,
    swX: 306,
    swY: 124,
  },
  C: {
    id: 'C',
    name: 'Host C',
    ip: '10.0.1.13',
    mac: 'CC:03',
    port: 3,
    x: 656,
    y: 52,
    wireX: 574,
    wireY: 52,
    swX: 454,
    swY: 96,
  },
  D: {
    id: 'D',
    name: 'Host D',
    ip: '10.0.1.14',
    mac: 'DD:04',
    port: 4,
    x: 656,
    y: 168,
    wireX: 574,
    wireY: 168,
    swX: 454,
    swY: 124,
  },
};

interface PacketFlight {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  label: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
}

interface MacEntry {
  mac: string;
  port: number;
  vlan: number;
  justLearned?: boolean;
}

interface ArpEntry {
  owner: 'Host A' | 'Host C';
  ip: string;
  mac: string;
  justLearned?: boolean;
}

interface FrameSummary {
  dstMac: string;
  srcMac: string;
  accessVlan: string;
  etherType: string;
  payload: string;
}

interface SimStep {
  title: string;
  bannerTone: 'ok' | 'warn' | 'danger' | 'neutral';
  explanation: string;
  flights: PacketFlight[];
  activeLinks: HostId[];
  blockedLinks?: HostId[];
  highlightedHost?: HostId;
  macTable: MacEntry[];
  arpCache: ArpEntry[];
  frame: FrameSummary | null;
}

function getHostVlan(host: HostId, vlanIsolated: boolean): number {
  if (!vlanIsolated) return 10;
  return host === 'A' || host === 'B' ? 10 : 20;
}

function buildScenarioSteps(scenario: ScenarioKind, vlanIsolated: boolean): SimStep[] {
  if (scenario === 'idle') {
    return [
      {
        title: 'Cold LAN — Empty Switch MAC Table & Empty ARP Caches',
        bannerTone: 'neutral',
        explanation: vlanIsolated
          ? 'VLAN Isolation is ON (A & B on VLAN 10; C & D on VLAN 20). Click "Send Packet (A → C)" to watch the switch confine ARP broadcasts strictly inside VLAN 10.'
          : 'All four hosts share VLAN 10 on switch SW-1. Neither SW-1 nor the hosts know any MAC locations yet. Click "Send Packet (A → C)" to watch ARP resolution and self-learning unfold.',
        flights: [],
        activeLinks: [],
        macTable: [],
        arpCache: [],
        frame: null,
      },
    ];
  }

  if (scenario === 'vlan-blocked') {
    return [
      {
        title: '1. Host A Broadcasts ARP Request (VLAN 10)',
        bannerTone: 'warn',
        explanation:
          'Host A wants to reach 10.0.1.13 (Host C) and has no ARP entry. It sends an Ethernet Broadcast (Dst = FF:FF:FF:FF:FF:FF) into Switch Port 1, which belongs to Access VLAN 10.',
        flights: [
          {
            fromX: HOSTS.A.wireX,
            fromY: HOSTS.A.wireY,
            toX: HOSTS.A.swX,
            toY: HOSTS.A.swY,
            label: 'ARP Req (Bcast)',
            tone: 'warn',
          },
        ],
        activeLinks: ['A'],
        highlightedHost: 'A',
        macTable: [],
        arpCache: [],
        frame: {
          dstMac: 'FF:FF:FF:FF:FF:FF',
          srcMac: 'AA:01',
          accessVlan: 'VLAN 10 (untagged on wire)',
          etherType: '0x0806 (ARP)',
          payload: 'Who has 10.0.1.13? Tell 10.0.1.11',
        },
      },
      {
        title: '2. Switch Learns A & Confines Broadcast to VLAN 10 Only',
        bannerTone: 'danger',
        explanation:
          'SW-1 learns AA:01 → Port 1 (VLAN 10) and floods the broadcast ONLY out other VLAN 10 ports (Port 2 → Host B). Ports 3 & 4 (VLAN 20) are strictly blocked at Layer 2!',
        flights: [
          {
            fromX: HOSTS.B.swX,
            fromY: HOSTS.B.swY,
            toX: HOSTS.B.wireX,
            toY: HOSTS.B.wireY,
            label: 'ARP Req (VLAN 10)',
            tone: 'warn',
          },
        ],
        activeLinks: ['B'],
        blockedLinks: ['C', 'D'],
        macTable: [{ mac: 'AA:01', port: 1, vlan: 10, justLearned: true }],
        arpCache: [],
        frame: {
          dstMac: 'FF:FF:FF:FF:FF:FF',
          srcMac: 'AA:01',
          accessVlan: 'VLAN 10 (untagged on wire)',
          etherType: '0x0806 (ARP)',
          payload: 'Flooded to Port 2 ONLY · Ports 3–4 (VLAN 20) blocked',
        },
      },
      {
        title: '3. Broadcast Contained — Host C Unreachable at Layer 2',
        bannerTone: 'danger',
        explanation:
          'Host B ignores the request (10.0.1.12 ≠ 10.0.1.13) and Host C sees zero bits. Note: Host A only tried direct ARP because both VLANs share 10.0.1.x (misconfiguration)—in production, each VLAN uses its own L3 IP subnet connected by a router (Ch 3).',
        flights: [],
        activeLinks: [],
        blockedLinks: ['C', 'D'],
        highlightedHost: 'A',
        macTable: [{ mac: 'AA:01', port: 1, vlan: 10 }],
        arpCache: [],
        frame: {
          dstMac: '— (ARP Timeout)',
          srcMac: 'AA:01',
          accessVlan: 'VLAN 10 ≠ 20 (Access ports)',
          etherType: '—',
          payload: 'Host C isolated in VLAN 20 · No L2 path exists',
        },
      },
    ];
  }

  if (scenario === 'aged-cam') {
    const warmArp: ArpEntry[] = [
      { owner: 'Host A', ip: '10.0.1.13', mac: 'CC:03' },
      { owner: 'Host C', ip: '10.0.1.11', mac: 'AA:01' },
    ];
    return [
      {
        title: '1. Warm ARP Hit → Host A Sends Unicast Frame (CC:03 Aged Out of CAM)',
        bannerTone: 'warn',
        explanation:
          'Host A’s ARP cache still holds 10.0.1.13 → CC:03, so it sends a UNICAST IPv4 frame (no ARP needed!). However, Host C has been silent longer than SW-1’s CAM aging timer (~300 s), so CC:03 was evicted from SW-1.',
        flights: [
          {
            fromX: HOSTS.A.wireX,
            fromY: HOSTS.A.wireY,
            toX: HOSTS.A.swX,
            toY: HOSTS.A.swY,
            label: 'Unicast → CC:03',
            tone: 'accent',
          },
        ],
        activeLinks: ['A'],
        highlightedHost: 'A',
        macTable: [{ mac: 'AA:01', port: 1, vlan: 10 }],
        arpCache: warmArp,
        frame: {
          dstMac: 'CC:03 (Unicast)',
          srcMac: 'AA:01',
          accessVlan: 'VLAN 10 (untagged on wire)',
          etherType: '0x0800 (IPv4)',
          payload: '10.0.1.11 → 10.0.1.13 [DATA] · CC:03 missing in CAM',
        },
      },
      {
        title: '2. Switch CAM Miss → Unknown Unicast Flooding Across VLAN 10!',
        bannerTone: 'warn',
        explanation:
          'SW-1 looks up Dst MAC = CC:03 in its CAM table → MISS! Even though this is a UNICAST frame (not FF:FF:FF:FF:FF:FF), a switch MUST flood unknown unicast out every other VLAN 10 port (Ports 2, 3, and 4).',
        flights: [
          {
            fromX: HOSTS.B.swX,
            fromY: HOSTS.B.swY,
            toX: HOSTS.B.wireX,
            toY: HOSTS.B.wireY,
            label: 'Unicast Flood → B',
            tone: 'warn',
          },
          {
            fromX: HOSTS.C.swX,
            fromY: HOSTS.C.swY,
            toX: HOSTS.C.wireX,
            toY: HOSTS.C.wireY,
            label: 'Unicast Flood → C',
            tone: 'warn',
          },
          {
            fromX: HOSTS.D.swX,
            fromY: HOSTS.D.swY,
            toX: HOSTS.D.wireX,
            toY: HOSTS.D.wireY,
            label: 'Unicast Flood → D',
            tone: 'warn',
          },
        ],
        activeLinks: ['B', 'C', 'D'],
        macTable: [{ mac: 'AA:01', port: 1, vlan: 10 }],
        arpCache: warmArp,
        frame: {
          dstMac: 'CC:03 (Unicast — CAM Miss!)',
          srcMac: 'AA:01',
          accessVlan: 'VLAN 10 (untagged on wire)',
          etherType: '0x0800 (IPv4)',
          payload: 'Unknown Unicast Flooded to Ports 2, 3, 4 (asymmetric routing hazard!)',
        },
      },
      {
        title: '3. B & D Hardware-Drop; Host C Replies & Re-Teaches SW-1',
        bannerTone: 'ok',
        explanation:
          'Hosts B and D discard the frame in NIC silicon (Dst CC:03 ≠ own MAC). Host C accepts it and replies to AA:01; SW-1 reads Src MAC = CC:03 on Port 3, re-learns CC:03 → Port 3, and stops flooding!',
        flights: [
          {
            fromX: HOSTS.C.wireX,
            fromY: HOSTS.C.wireY,
            toX: HOSTS.C.swX,
            toY: HOSTS.C.swY,
            label: 'Reply (Re-learns C)',
            tone: 'ok',
          },
        ],
        activeLinks: ['C'],
        highlightedHost: 'C',
        macTable: [
          { mac: 'AA:01', port: 1, vlan: 10 },
          { mac: 'CC:03', port: 3, vlan: 10, justLearned: true },
        ],
        arpCache: warmArp,
        frame: {
          dstMac: 'AA:01 (Unicast)',
          srcMac: 'CC:03',
          accessVlan: 'VLAN 10 (untagged on wire)',
          etherType: '0x0800 (IPv4)',
          payload: '10.0.1.13 → 10.0.1.11 [ACK] · CAM entry restored!',
        },
      },
    ];
  }

  if (scenario === 'cached-fast') {
    const baseMac: MacEntry[] = [
      { mac: 'AA:01', port: 1, vlan: 10 },
      { mac: 'CC:03', port: 3, vlan: 10 },
    ];
    const baseArp: ArpEntry[] = [
      { owner: 'Host A', ip: '10.0.1.13', mac: 'CC:03' },
      { owner: 'Host C', ip: '10.0.1.11', mac: 'AA:01' },
    ];
    return [
      {
        title: '1. ARP Cache HIT on Host A → Direct Unicast Frame',
        bannerTone: 'ok',
        explanation:
          'Host A already has 10.0.1.13 → CC:03 cached! Zero ARP broadcast needed. Host A builds an IPv4 Ethernet frame with Dst MAC = CC:03 and sends it immediately to SW-1 Port 1.',
        flights: [
          {
            fromX: HOSTS.A.wireX,
            fromY: HOSTS.A.wireY,
            toX: HOSTS.A.swX,
            toY: HOSTS.A.swY,
            label: 'IPv4 Data → CC:03',
            tone: 'ok',
          },
        ],
        activeLinks: ['A'],
        highlightedHost: 'A',
        macTable: baseMac,
        arpCache: baseArp,
        frame: {
          dstMac: 'CC:03 (Unicast)',
          srcMac: 'AA:01',
          accessVlan: 'VLAN 10 (untagged on wire)',
          etherType: '0x0800 (IPv4)',
          payload: '10.0.1.11 → 10.0.1.13 [DATA]',
        },
      },
      {
        title: '2. Switch MAC Table HIT → Unicast Fast Path (Zero Flooding)',
        bannerTone: 'ok',
        explanation:
          'SW-1 looks up Dst MAC CC:03 → exact HIT on Port 3! The switch forwards ONLY out Port 3 straight to Host C. Hosts B and D see zero traffic and their links stay 100% free.',
        flights: [
          {
            fromX: HOSTS.C.swX,
            fromY: HOSTS.C.swY,
            toX: HOSTS.C.wireX,
            toY: HOSTS.C.wireY,
            label: 'Unicast → Port 3',
            tone: 'ok',
          },
        ],
        activeLinks: ['C'],
        highlightedHost: 'C',
        macTable: baseMac,
        arpCache: baseArp,
        frame: {
          dstMac: 'CC:03 (Unicast)',
          srcMac: 'AA:01',
          accessVlan: 'VLAN 10 (untagged on wire)',
          etherType: '0x0800 (IPv4)',
          payload: 'Delivered to Host C · B & D untouched',
        },
      },
    ];
  }

  // 'cold-arp': Full cold-start Host A -> Host C flow
  return [
    {
      title: '1. ARP Miss on Host A → Broadcast ARP Request',
      bannerTone: 'warn',
      explanation:
        'Host A wants to send an IP packet to 10.0.1.13, but its ARP cache is empty. It queues the IP packet and transmits an Ethernet Broadcast (Dst = FF:FF:FF:FF:FF:FF) to Port 1.',
      flights: [
        {
          fromX: HOSTS.A.wireX,
          fromY: HOSTS.A.wireY,
          toX: HOSTS.A.swX,
          toY: HOSTS.A.swY,
          label: 'ARP Req (Bcast)',
          tone: 'warn',
        },
      ],
      activeLinks: ['A'],
      highlightedHost: 'A',
      macTable: [],
      arpCache: [],
      frame: {
        dstMac: 'FF:FF:FF:FF:FF:FF',
        srcMac: 'AA:01',
        accessVlan: 'VLAN 10 (untagged on wire)',
        etherType: '0x0806 (ARP)',
        payload: 'Who has 10.0.1.13? Tell 10.0.1.11 (AA:01)',
      },
    },
    {
      title: '2. Switch Learns A (Port 1) & Floods All Other VLAN 10 Ports',
      bannerTone: 'warn',
      explanation:
        'SW-1 inspects Src MAC = AA:01 on ingress Port 1 and records AA:01 → Port 1. Because Dst = FF:FF:FF:FF:FF:FF is a broadcast, SW-1 floods copies out Ports 2, 3, and 4.',
      flights: [
        {
          fromX: HOSTS.B.swX,
          fromY: HOSTS.B.swY,
          toX: HOSTS.B.wireX,
          toY: HOSTS.B.wireY,
          label: 'Flood → B',
          tone: 'warn',
        },
        {
          fromX: HOSTS.C.swX,
          fromY: HOSTS.C.swY,
          toX: HOSTS.C.wireX,
          toY: HOSTS.C.wireY,
          label: 'Flood → C',
          tone: 'warn',
        },
        {
          fromX: HOSTS.D.swX,
          fromY: HOSTS.D.swY,
          toX: HOSTS.D.wireX,
          toY: HOSTS.D.wireY,
          label: 'Flood → D',
          tone: 'warn',
        },
      ],
      activeLinks: ['B', 'C', 'D'],
      macTable: [{ mac: 'AA:01', port: 1, vlan: 10, justLearned: true }],
      arpCache: [],
      frame: {
        dstMac: 'FF:FF:FF:FF:FF:FF',
        srcMac: 'AA:01',
        accessVlan: 'VLAN 10 (untagged on wire)',
        etherType: '0x0806 (ARP)',
        payload: 'Flooded out Ports 2, 3, 4 (never back out Port 1)',
      },
    },
    {
      title: '3. B & D Drop; Host C Caches A & Sends Unicast ARP Reply',
      bannerTone: 'ok',
      explanation:
        'Hosts B and D see Target IP 10.0.1.13 ≠ their IP and silently drop it. Host C matches 10.0.1.13, caches 10.0.1.11 → AA:01, and replies UNICAST directly to AA:01.',
      flights: [
        {
          fromX: HOSTS.C.wireX,
          fromY: HOSTS.C.wireY,
          toX: HOSTS.C.swX,
          toY: HOSTS.C.swY,
          label: 'ARP Reply (Unicast)',
          tone: 'accent',
        },
      ],
      activeLinks: ['C'],
      highlightedHost: 'C',
      macTable: [{ mac: 'AA:01', port: 1, vlan: 10 }],
      arpCache: [{ owner: 'Host C', ip: '10.0.1.11', mac: 'AA:01', justLearned: true }],
      frame: {
        dstMac: 'AA:01 (Unicast)',
        srcMac: 'CC:03',
        accessVlan: 'VLAN 10 (untagged on wire)',
        etherType: '0x0806 (ARP)',
        payload: '10.0.1.13 is at CC:03',
      },
    },
    {
      title: '4. Switch Learns C (Port 3) & Forwards Unicast Reply to A',
      bannerTone: 'ok',
      explanation:
        'SW-1 reads Src MAC = CC:03 on Port 3 and learns CC:03 → Port 3. It looks up Dst MAC = AA:01 → HIT on Port 1! Reply goes ONLY to Host A, which caches 10.0.1.13 → CC:03.',
      flights: [
        {
          fromX: HOSTS.A.swX,
          fromY: HOSTS.A.swY,
          toX: HOSTS.A.wireX,
          toY: HOSTS.A.wireY,
          label: 'ARP Reply → Port 1',
          tone: 'accent',
        },
      ],
      activeLinks: ['A'],
      highlightedHost: 'A',
      macTable: [
        { mac: 'AA:01', port: 1, vlan: 10 },
        { mac: 'CC:03', port: 3, vlan: 10, justLearned: true },
      ],
      arpCache: [
        { owner: 'Host A', ip: '10.0.1.13', mac: 'CC:03', justLearned: true },
        { owner: 'Host C', ip: '10.0.1.11', mac: 'AA:01' },
      ],
      frame: {
        dstMac: 'AA:01 (Unicast)',
        srcMac: 'CC:03',
        accessVlan: 'VLAN 10 (untagged on wire)',
        etherType: '0x0806 (ARP)',
        payload: 'Unicast Port 3 → Port 1 · B & D never see it',
      },
    },
    {
      title: '5. Queued IPv4 Data Frame Forwarded Unicast (A → SW-1 → C)',
      bannerTone: 'ok',
      explanation:
        'Now both Host A’s ARP cache and SW-1’s MAC table are warm. Host A transmits the IPv4 Data Frame (Dst = CC:03), and SW-1 switches it directly from Port 1 to Port 3 with zero flooding!',
      flights: [
        {
          fromX: HOSTS.A.wireX,
          fromY: HOSTS.A.wireY,
          toX: HOSTS.A.swX,
          toY: HOSTS.A.swY,
          label: 'IPv4 Data',
          tone: 'ok',
        },
        {
          fromX: HOSTS.C.swX,
          fromY: HOSTS.C.swY,
          toX: HOSTS.C.wireX,
          toY: HOSTS.C.wireY,
          label: 'Unicast → C',
          tone: 'ok',
        },
      ],
      activeLinks: ['A', 'C'],
      highlightedHost: 'C',
      macTable: [
        { mac: 'AA:01', port: 1, vlan: 10 },
        { mac: 'CC:03', port: 3, vlan: 10 },
      ],
      arpCache: [
        { owner: 'Host A', ip: '10.0.1.13', mac: 'CC:03' },
        { owner: 'Host C', ip: '10.0.1.11', mac: 'AA:01' },
      ],
      frame: {
        dstMac: 'CC:03 (Unicast)',
        srcMac: 'AA:01',
        accessVlan: 'VLAN 10 (untagged on wire)',
        etherType: '0x0800 (IPv4)',
        payload: '10.0.1.11 → 10.0.1.13 [DATA] · Fast Path Ready!',
      },
    },
  ];
}

function toneColors(tone: PacketFlight['tone']) {
  switch (tone) {
    case 'ok':
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    case 'purple':
      return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
    default:
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
  }
}

export function SwitchArpLearningLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [vlanIsolated, setVlanIsolated] = useState(false);
  const [scenario, setScenario] = useState<ScenarioKind>('idle');
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [animNonce, setAnimNonce] = useState(0);

  const steps = buildScenarioSteps(scenario, vlanIsolated);
  const clampedIdx = Math.min(stepIdx, steps.length - 1);
  const current = steps[clampedIdx] ?? steps[0];

  // Auto-advance timer when playing through a scenario
  useEffect(() => {
    if (!autoPlaying) return;
    if (clampedIdx >= steps.length - 1) {
      setAutoPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => prev + 1);
      setAnimNonce((n) => n + 1);
    }, reducedMotion ? 1100 : 1650);
    return () => window.clearTimeout(timer);
  }, [autoPlaying, clampedIdx, steps.length, reducedMotion]);

  // GSAP packet flight + newly-learned row emphasis
  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const tokens = root.querySelectorAll<SVGGElement>('.arp-flight-token');
      tokens.forEach((el, idx) => {
        const flight = current.flights[idx];
        if (!flight) return;
        const midX = (flight.fromX + flight.toX) / 2;
        const midY = (flight.fromY + flight.toY) / 2;
        if (reducedMotion) {
          gsap.set(el, { x: midX, y: midY, opacity: 1 });
        } else {
          const isTwoHopStep = scenario === 'cold-arp' && clampedIdx === 4;
          gsap.fromTo(
            el,
            { x: flight.fromX, y: flight.fromY, opacity: isTwoHopStep && idx > 0 ? 0 : 0.2, scale: 0.9 },
            {
              x: flight.toX,
              y: flight.toY,
              opacity: 1,
              scale: 1,
              duration: isTwoHopStep ? 0.55 : 0.9,
              ease: 'power2.inOut',
              delay: isTwoHopStep && idx > 0 ? 0.55 : 0,
            }
          );
        }
      });

      const learnedRows = root.querySelectorAll<HTMLElement>('.newly-learned-row');
      if (learnedRows.length > 0 && !reducedMotion) {
        gsap.fromTo(
          learnedRows,
          { opacity: 0.25, x: -8 },
          { opacity: 1, x: 0, duration: 0.32, ease: 'power2.out', stagger: 0.06 }
        );
      }
    },
    { scope: containerRef, dependencies: [scenario, clampedIdx, vlanIsolated, animNonce, reducedMotion] }
  );

  const handleSendCold = () => {
    const nextScenario: ScenarioKind = vlanIsolated ? 'vlan-blocked' : 'cold-arp';
    setScenario(nextScenario);
    setStepIdx(0);
    setAutoPlaying(true);
    setAnimNonce((n) => n + 1);
  };

  const handleSendCached = () => {
    if (vlanIsolated) return;
    setScenario('cached-fast');
    setStepIdx(0);
    setAutoPlaying(true);
    setAnimNonce((n) => n + 1);
  };

  const handleSendAgedCam = () => {
    if (vlanIsolated) return;
    setScenario('aged-cam');
    setStepIdx(0);
    setAutoPlaying(true);
    setAnimNonce((n) => n + 1);
  };

  const handleToggleVlan = () => {
    setVlanIsolated((prev) => !prev);
    setScenario('idle');
    setStepIdx(0);
    setAutoPlaying(false);
    setAnimNonce((n) => n + 1);
  };

  const handleReset = () => {
    setScenario('idle');
    setStepIdx(0);
    setAutoPlaying(false);
    setAnimNonce((n) => n + 1);
  };

  const bannerClass =
    current.bannerTone === 'ok'
      ? 'lab-banner--ok'
      : current.bannerTone === 'danger'
      ? 'lab-banner--danger'
      : current.bannerTone === 'warn'
      ? 'lab-banner--warn'
      : '';

  return (
    <CustomLab
      title="L2 Switch Self-Learning, ARP & VLAN Broadcast Containment"
      badge={vlanIsolated ? 'VLAN 10 ≠ VLAN 20' : 'Single VLAN 10'}
      actions={
        <>
          <button
            type="button"
            className="step-btn primary"
            onClick={handleSendCold}
          >
            <Send size={13} /> Send Packet (A → C)
          </button>
          <button
            type="button"
            className={`step-btn ${scenario === 'cached-fast' ? 'active' : ''}`}
            disabled={vlanIsolated}
            onClick={handleSendCached}
            title={
              vlanIsolated
                ? 'Disable VLAN Isolation to test same-VLAN cached unicast fast path'
                : 'Transmit again with warm Host ARP cache and Switch MAC table'
            }
          >
            <Zap size={13} /> Cached Fast Path
          </button>
          <button
            type="button"
            className={`step-btn ${scenario === 'aged-cam' ? 'active' : ''}`}
            disabled={vlanIsolated}
            onClick={handleSendAgedCam}
            title={
              vlanIsolated
                ? 'Disable VLAN Isolation to test unknown unicast flooding'
                : 'Host A ARP is warm, but CC:03 aged out of SW-1 CAM → unknown unicast flood!'
            }
          >
            <Radio size={13} /> Aged-Out CAM
          </button>
          <button
            type="button"
            className={`step-btn ${vlanIsolated ? 'danger-active' : ''}`}
            onClick={handleToggleVlan}
          >
            <Shield size={13} /> {vlanIsolated ? 'VLAN Isolation: ON' : 'Toggle VLAN Isolation'}
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Step Bar */}
        {steps.length > 1 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
            <div className="step-pills">
              {steps.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  className={`step-pill ${idx === clampedIdx ? 'active' : ''}`}
                  onClick={() => {
                    setAutoPlaying(false);
                    setStepIdx(idx);
                    setAnimNonce((n) => n + 1);
                  }}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className="step-btn"
                disabled={clampedIdx === 0}
                onClick={() => {
                  setAutoPlaying(false);
                  setStepIdx((i) => Math.max(0, i - 1));
                  setAnimNonce((n) => n + 1);
                }}
              >
                <ChevronLeft size={13} /> Prev
              </button>
              <span className="slide-counter">
                Step {clampedIdx + 1} / {steps.length}
              </span>
              <button
                type="button"
                className="step-btn"
                disabled={clampedIdx === steps.length - 1}
                onClick={() => {
                  setAutoPlaying(false);
                  setStepIdx((i) => Math.min(steps.length - 1, i + 1));
                  setAnimNonce((n) => n + 1);
                }}
              >
                Next <ChevronRight size={13} />
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setStepIdx(0);
                  setAutoPlaying(true);
                  setAnimNonce((n) => n + 1);
                }}
              >
                <Play size={12} /> Replay
              </button>
            </div>
          </div>
        )}

        {/* Interactive LAN Topology SVG */}
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-subtle)',
            padding: '0.35rem 0.5rem',
          }}
        >
          <svg
            viewBox="0 0 760 220"
            style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 205 }}
            role="img"
            aria-label="Four hosts connected to a self-learning Layer 2 Ethernet switch showing ARP resolution, MAC table learning, and VLAN isolation"
          >
            {/* VLAN Isolation Zones */}
            {vlanIsolated && (
              <>
                <rect
                  x="10"
                  y="8"
                  width="364"
                  height="204"
                  rx="10"
                  fill="var(--accent-soft)"
                  stroke="var(--accent-border)"
                  strokeDasharray="6 4"
                />
                <text x="22" y="23" fontSize="10" fontWeight="700" fill="var(--accent)">
                  VLAN 10 (Broadcast Domain A)
                </text>

                <rect
                  x="386"
                  y="8"
                  width="364"
                  height="204"
                  rx="10"
                  fill="var(--purple-soft)"
                  stroke="var(--purple-border)"
                  strokeDasharray="6 4"
                />
                <text x="738" y="23" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--purple)">
                  VLAN 20 (Broadcast Domain B)
                </text>
              </>
            )}

            {/* Physical Ethernet Links */}
            {(Object.keys(HOSTS) as HostId[]).map((id) => {
              const h = HOSTS[id];
              const isActive = current.activeLinks.includes(id);
              const isBlocked = current.blockedLinks?.includes(id) ?? false;
              const stroke = isBlocked
                ? 'var(--danger)'
                : isActive
                ? 'var(--accent)'
                : 'var(--border-strong)';
              return (
                <g key={`link-${id}`}>
                  <line
                    x1={h.wireX}
                    y1={h.wireY}
                    x2={h.swX}
                    y2={h.swY}
                    stroke={stroke}
                    strokeWidth={isActive ? 3 : 2}
                    strokeDasharray={isBlocked ? '5 4' : undefined}
                  />
                  {/* Port Label near Switch */}
                  <text
                    x={h.swX + (h.wireX < h.swX ? -18 : 18)}
                    y={h.swY + (h.wireY < h.swY ? -8 : 14)}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    className="mono"
                    fill={isBlocked ? 'var(--danger)' : 'var(--text-muted)'}
                  >
                    P{h.port}
                  </text>
                  {isBlocked && (
                    <g transform={`translate(${(h.wireX + h.swX) / 2}, ${(h.wireY + h.swY) / 2})`}>
                      <rect
                        x="-36"
                        y="-10"
                        width="72"
                        height="20"
                        rx="4"
                        fill="var(--danger-soft)"
                        stroke="var(--danger)"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="700"
                        fill="var(--danger)"
                      >
                        ✕ VLAN BLOCK
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Central L2 Switch */}
            <rect
              x="306"
              y="76"
              width="148"
              height="68"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <text x="380" y="99" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
              L2 Switch (SW-1)
            </text>
            <text x="380" y="116" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              Self-Learning MAC Table
            </text>
            <text x="380" y="132" textAnchor="middle" fontSize="9.5" className="mono" fill="var(--accent)">
              {current.macTable.length} {current.macTable.length === 1 ? 'entry' : 'entries'} learned
            </text>

            {/* Four Hosts */}
            {(Object.keys(HOSTS) as HostId[]).map((id) => {
              const h = HOSTS[id];
              const vlan = getHostVlan(id, vlanIsolated);
              const isHighlighted = current.highlightedHost === id;
              const isVlan20 = vlan === 20;
              return (
                <g key={id}>
                  <rect
                    x={h.x - 82}
                    y={h.y - 30}
                    width="164"
                    height="60"
                    rx="8"
                    fill="var(--bg-elevated)"
                    stroke={
                      isHighlighted
                        ? 'var(--ok)'
                        : isVlan20
                        ? 'var(--purple)'
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isHighlighted ? 2.2 : 1.3}
                  />
                  <text
                    x={h.x - 70}
                    y={h.y - 11}
                    fontSize="11.5"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {h.name}
                  </text>
                  <rect
                    x={h.x + 18}
                    y={h.y - 23}
                    width="54"
                    height="16"
                    rx="4"
                    fill={isVlan20 ? 'var(--purple-soft)' : 'var(--accent-soft)'}
                    stroke={isVlan20 ? 'var(--purple-border)' : 'var(--accent-border)'}
                  />
                  <text
                    x={h.x + 45}
                    y={h.y - 12}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    className="mono"
                    fill={isVlan20 ? 'var(--purple)' : 'var(--accent)'}
                  >
                    VLAN {vlan}
                  </text>
                  <text
                    x={h.x - 70}
                    y={h.y + 6}
                    fontSize="10"
                    className="mono"
                    fill="var(--text-secondary)"
                  >
                    IP: {h.ip}
                  </text>
                  <text
                    x={h.x - 70}
                    y={h.y + 21}
                    fontSize="10"
                    className="mono"
                    fill="var(--text-muted)"
                  >
                    MAC: {h.mac}
                  </text>
                </g>
              );
            })}

            {/* Animated Packet Tokens */}
            {current.flights.map((flight, idx) => {
              const colors = toneColors(flight.tone);
              return (
                <g
                  key={`flight-${scenario}-${clampedIdx}-${idx}`}
                  className="arp-flight-token"
                >
                  <rect
                    x="-54"
                    y="-12"
                    width="108"
                    height="24"
                    rx="12"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth="1.6"
                  />
                  <text
                    x="0"
                    y="3.5"
                    textAnchor="middle"
                    fontSize="9.3"
                    fontWeight="700"
                    className="mono"
                    fill={colors.text}
                  >
                    {flight.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Live Banner Explanation */}
        <div className={`lab-banner ${bannerClass}`} style={{ padding: '0.5rem 0.85rem' }}>
          <div style={{ fontSize: '0.84rem', lineHeight: 1.45 }}>
            <strong>{current.title}:</strong> {current.explanation}
          </div>
        </div>

        {/* 3 Live State Inspectors */}
        <div className="lab-grid-3" style={{ gap: '0.65rem' }}>
          {/* 1. Switch MAC Table */}
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.4rem' }}>
              <Layers size={13} /> Switch MAC Table (CAM)
            </div>
            {current.macTable.length === 0 ? (
              <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-faint)' }}>
                (empty — switch will flood unknown MACs)
              </div>
            ) : (
              <div className="kv-list" style={{ gap: '0.28rem', fontSize: '0.78rem' }}>
                {current.macTable.map((entry) => (
                  <div
                    key={`${entry.mac}-${entry.port}`}
                    className={`kv-row mono ${entry.justLearned ? 'newly-learned-row' : ''}`}
                    style={{
                      padding: '0.2rem 0.45rem',
                      borderRadius: 'var(--radius-xs)',
                      background: entry.justLearned ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                      border: `1px solid ${entry.justLearned ? 'var(--ok-border)' : 'var(--border)'}`,
                    }}
                  >
                    <span style={{ fontWeight: 700, color: 'var(--text)' }}>{entry.mac}</span>
                    <span style={{ color: entry.justLearned ? 'var(--ok)' : 'var(--text-secondary)' }}>
                      Port {entry.port} · VLAN {entry.vlan}
                      {entry.justLearned ? ' ★' : ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. Host ARP Caches */}
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.4rem' }}>
              Host ARP Caches (IP → MAC)
            </div>
            {current.arpCache.length === 0 ? (
              <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-faint)' }}>
                (empty — Host A &amp; C have no IP→MAC mappings)
              </div>
            ) : (
              <div className="kv-list" style={{ gap: '0.28rem', fontSize: '0.78rem' }}>
                {current.arpCache.map((entry) => (
                  <div
                    key={`${entry.owner}-${entry.ip}`}
                    className={`kv-row mono ${entry.justLearned ? 'newly-learned-row' : ''}`}
                    style={{
                      padding: '0.2rem 0.45rem',
                      borderRadius: 'var(--radius-xs)',
                      background: entry.justLearned ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      border: `1px solid ${entry.justLearned ? 'var(--accent-border)' : 'var(--border)'}`,
                    }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>{entry.owner}</span>
                    <span style={{ fontWeight: 650, color: entry.justLearned ? 'var(--accent)' : 'var(--text)' }}>
                      {entry.ip} → {entry.mac}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. Wire Ethernet Frame Inspector */}
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.4rem' }}>
              Active Ethernet II Frame
            </div>
            {!current.frame ? (
              <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-faint)' }}>
                (wire idle — trigger a transmission above)
              </div>
            ) : (
              <div className="kv-list mono" style={{ gap: '0.2rem', fontSize: '0.75rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Dst MAC</span>
                  <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{current.frame.dstMac}</span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Src MAC</span>
                  <span>{current.frame.srcMac}</span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>EtherType</span>
                  <span>{current.frame.etherType}</span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Access Port</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{current.frame.accessVlan}</span>
                </div>
                <div
                  style={{
                    marginTop: '0.15rem',
                    paddingTop: '0.2rem',
                    borderTop: '1px dashed var(--border)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.72rem',
                  }}
                >
                  {current.frame.payload}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
