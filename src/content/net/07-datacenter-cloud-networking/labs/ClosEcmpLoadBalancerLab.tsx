import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  ArrowRightLeft,
  CheckCircle2,
  Network,
  Play,
  RotateCcw,
  Shuffle,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'clos' | 'lb';
type FabricPolicy = 'ecmp-collision' | 'ecmp-lucky' | 'spray';
type LbArchitecture = 'dsr' | 'l7';

type LinkId =
  | 'L1-S1'
  | 'L1-S2'
  | 'L2-S1'
  | 'L2-S2'
  | 'S1-L3'
  | 'S1-L4'
  | 'S2-L3'
  | 'S2-L4';

interface FlowSpec {
  id: string;
  label: string;
  kind: 'elephant' | 'mouse';
  gbps: number;
  srcLeaf: 1 | 2;
  dstLeaf: 3 | 4;
  fiveTuple: string;
  ecmpCollisionSpine: 1 | 2;
  ecmpLuckySpine: 1 | 2;
}

const LINK_CAP_GBPS = 50;

// Both 40G elephants originate on Leaf 1 so that when 5-tuple ECMP hashes both onto Spine 1,
// they genuinely collide on the SINGLE 50 Gbps physical uplink (Leaf 1 -> Spine 1)!
const FLOWS: FlowSpec[] = [
  {
    id: 'E1',
    label: 'Elephant E1 (Storage Sync)',
    kind: 'elephant',
    gbps: 40,
    srcLeaf: 1,
    dstLeaf: 3,
    fiveTuple: '10.1.0.1:9000→10.3.0.1',
    ecmpCollisionSpine: 1,
    ecmpLuckySpine: 1,
  },
  {
    id: 'E2',
    label: 'Elephant E2 (Spark Shuffle)',
    kind: 'elephant',
    gbps: 40,
    srcLeaf: 1,
    dstLeaf: 4,
    fiveTuple: '10.1.0.2:7077→10.4.0.2',
    ecmpCollisionSpine: 1,
    ecmpLuckySpine: 2,
  },
  {
    id: 'M1',
    label: 'Mouse M1 (API RPC)',
    kind: 'mouse',
    gbps: 2,
    srcLeaf: 1,
    dstLeaf: 3,
    fiveTuple: '10.1.0.9:51204→10.3.0.8',
    ecmpCollisionSpine: 1,
    ecmpLuckySpine: 1,
  },
  {
    id: 'M2',
    label: 'Mouse M2 (Search RPC)',
    kind: 'mouse',
    gbps: 2,
    srcLeaf: 1,
    dstLeaf: 4,
    fiveTuple: '10.1.0.7:51811→10.4.0.4',
    ecmpCollisionSpine: 2,
    ecmpLuckySpine: 2,
  },
  {
    id: 'M3',
    label: 'Mouse M3 (Health)',
    kind: 'mouse',
    gbps: 2,
    srcLeaf: 2,
    dstLeaf: 3,
    fiveTuple: '10.2.0.5:52010→10.3.0.9',
    ecmpCollisionSpine: 2,
    ecmpLuckySpine: 1,
  },
  {
    id: 'M4',
    label: 'Mouse M4 (Metrics)',
    kind: 'mouse',
    gbps: 2,
    srcLeaf: 2,
    dstLeaf: 4,
    fiveTuple: '10.2.0.3:52988→10.4.0.6',
    ecmpCollisionSpine: 1,
    ecmpLuckySpine: 2,
  },
];

interface LinkStats {
  offered: number;
  delivered: number;
  dropped: number;
  utilPct: number;
}

function computeFabricStats(policy: FabricPolicy): {
  links: Record<LinkId, LinkStats>;
  l1ToS1: LinkStats;
  l1ToS2: LinkStats;
  totalOffered: number;
  totalDelivered: number;
  totalDropped: number;
} {
  const offeredMap: Record<LinkId, number> = {
    'L1-S1': 0,
    'L1-S2': 0,
    'L2-S1': 0,
    'L2-S2': 0,
    'S1-L3': 0,
    'S1-L4': 0,
    'S2-L3': 0,
    'S2-L4': 0,
  };

  let totalOffered = 0;

  for (const f of FLOWS) {
    totalOffered += f.gbps;
    if (policy === 'spray') {
      const half = f.gbps / 2;
      offeredMap[`L${f.srcLeaf}-S1` as LinkId] += half;
      offeredMap[`L${f.srcLeaf}-S2` as LinkId] += half;
      offeredMap[`S1-L${f.dstLeaf}` as LinkId] += half;
      offeredMap[`S2-L${f.dstLeaf}` as LinkId] += half;
    } else {
      const spine =
        policy === 'ecmp-collision' ? f.ecmpCollisionSpine : f.ecmpLuckySpine;
      offeredMap[`L${f.srcLeaf}-S${spine}` as LinkId] += f.gbps;
      offeredMap[`S${spine}-L${f.dstLeaf}` as LinkId] += f.gbps;
    }
  }

  // Compute uplink drops first (uplink bottleneck scales downstream link arrivals)
  const uplinkIds: LinkId[] = ['L1-S1', 'L1-S2', 'L2-S1', 'L2-S2'];
  const links = {} as Record<LinkId, LinkStats>;
  let totalDropped = 0;

  for (const id of uplinkIds) {
    const off = offeredMap[id];
    const del = Math.min(LINK_CAP_GBPS, off);
    const drp = Math.max(0, off - LINK_CAP_GBPS);
    totalDropped += drp;
    links[id] = {
      offered: off,
      delivered: del,
      dropped: drp,
      utilPct: Math.round((off / LINK_CAP_GBPS) * 100),
    };
  }

  // Downlink arrivals account for upstream survival ratio on each Leaf->Spine uplink
  const downlinkArrivals: Record<'S1-L3' | 'S1-L4' | 'S2-L3' | 'S2-L4', number> = {
    'S1-L3': 0,
    'S1-L4': 0,
    'S2-L3': 0,
    'S2-L4': 0,
  };

  for (const f of FLOWS) {
    if (policy === 'spray') {
      for (const s of [1, 2] as const) {
        const upId = `L${f.srcLeaf}-S${s}` as LinkId;
        const survival =
          links[upId].offered > 0 ? links[upId].delivered / links[upId].offered : 1;
        downlinkArrivals[`S${s}-L${f.dstLeaf}` as 'S1-L3'] += (f.gbps / 2) * survival;
      }
    } else {
      const s =
        policy === 'ecmp-collision' ? f.ecmpCollisionSpine : f.ecmpLuckySpine;
      const upId = `L${f.srcLeaf}-S${s}` as LinkId;
      const survival =
        links[upId].offered > 0 ? links[upId].delivered / links[upId].offered : 1;
      downlinkArrivals[`S${s}-L${f.dstLeaf}` as 'S1-L3'] += f.gbps * survival;
    }
  }

  for (const id of ['S1-L3', 'S1-L4', 'S2-L3', 'S2-L4'] as const) {
    const off = Math.round(downlinkArrivals[id]);
    const del = Math.min(LINK_CAP_GBPS, off);
    const drp = Math.max(0, off - LINK_CAP_GBPS);
    totalDropped += drp;
    links[id] = {
      offered: off,
      delivered: del,
      dropped: drp,
      utilPct: Math.round((off / LINK_CAP_GBPS) * 100),
    };
  }

  return {
    links,
    l1ToS1: links['L1-S1'],
    l1ToS2: links['L1-S2'],
    totalOffered,
    totalDelivered: totalOffered - totalDropped,
    totalDropped,
  };
}

function getLinkVisual(st: LinkStats, isSpray: boolean): {
  stroke: string;
  strokeWidth: number;
  opacity: number;
} {
  if (st.dropped > 0) {
    return { stroke: 'var(--danger)', strokeWidth: 4.8, opacity: 1 };
  }
  if (st.offered >= 20) {
    return {
      stroke: isSpray ? 'var(--ok)' : 'var(--accent)',
      strokeWidth: 3.3,
      opacity: 0.95,
    };
  }
  if (st.offered > 0) {
    return { stroke: 'var(--warn)', strokeWidth: 2, opacity: 0.85 };
  }
  return { stroke: 'var(--border-strong)', strokeWidth: 1.25, opacity: 0.4 };
}

export function ClosEcmpLoadBalancerLab() {
  const { reducedMotion } = useSlidePlayback();
  const [labMode, setLabMode] = useState<LabMode>('clos');
  const [policy, setPolicy] = useState<FabricPolicy>('ecmp-collision');
  const [lbArch, setLbArch] = useState<LbArchitecture>('dsr');
  const [pulseCount, setPulseCount] = useState(0);
  const [lbRequestsSent, setLbRequestsSent] = useState(1);

  const rootRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const reqDotRef = useRef<SVGCircleElement>(null);
  const fwdDotRef = useRef<SVGCircleElement>(null);
  const retDot1Ref = useRef<SVGCircleElement>(null);
  const retDot2Ref = useRef<SVGCircleElement>(null);

  const stats = computeFabricStats(policy);
  const isCongested = stats.totalDropped > 0;
  const isSpray = policy === 'spray';

  // Animate Clos fabric pulses & congestion shake
  useGSAP(
    () => {
      if (reducedMotion || labMode !== 'clos' || !rootRef.current) return;

      if (isCongested && bannerRef.current) {
        gsap.fromTo(
          bannerRef.current,
          { x: -5 },
          { x: 0, duration: 0.35, ease: 'elastic.out(1.2, 0.35)' }
        );
      }

      const pulses = rootRef.current.querySelectorAll('.clos-pulse');
      if (pulses.length > 0) {
        gsap.fromTo(
          pulses,
          { opacity: 0.25, scale: 0.7 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.32,
            stagger: 0.04,
            ease: 'power2.out',
          }
        );
      }
    },
    { dependencies: [labMode, policy, pulseCount, isCongested, reducedMotion] }
  );

  // Animate L4 DSR vs L7 Reverse Proxy packet tokens directly along drawn SVG arrow paths
  useGSAP(
    () => {
      if (reducedMotion || labMode !== 'lb') return;

      const tl = gsap.timeline();
      if (reqDotRef.current) {
        // Tracks path: M 130 98 L 312 46
        tl.fromTo(
          reqDotRef.current,
          { attr: { cx: 130, cy: 98 }, opacity: 0 },
          {
            attr: { cx: 312, cy: 46 },
            opacity: 1,
            duration: 0.42,
            ease: 'power1.inOut',
          }
        );
      }
      if (fwdDotRef.current) {
        // Tracks path: M 502 46 L 672 98
        tl.fromTo(
          fwdDotRef.current,
          { attr: { cx: 502, cy: 46 }, opacity: 0 },
          {
            attr: { cx: 672, cy: 98 },
            opacity: 1,
            duration: 0.42,
            ease: 'power1.inOut',
          },
          '-=0.05'
        );
      }
      if (lbArch === 'dsr') {
        // Direct Server Return tracks path: M 678 138 L 136 138
        if (retDot1Ref.current) {
          tl.fromTo(
            retDot1Ref.current,
            { attr: { cx: 678, cy: 138 }, opacity: 0 },
            {
              attr: { cx: 136, cy: 138 },
              opacity: 1,
              duration: 0.65,
              ease: 'power2.inOut',
            },
            '-=0.05'
          );
        }
      } else {
        // L7 Proxy hairpin 3a tracks path: M 678 118 L 508 74
        if (retDot1Ref.current) {
          tl.fromTo(
            retDot1Ref.current,
            { attr: { cx: 678, cy: 118 }, opacity: 0 },
            {
              attr: { cx: 508, cy: 74 },
              opacity: 1,
              duration: 0.45,
              ease: 'power1.inOut',
            },
            '-=0.05'
          );
        }
        // L7 Proxy hairpin 3b tracks path: M 318 74 L 136 118
        if (retDot2Ref.current) {
          tl.fromTo(
            retDot2Ref.current,
            { attr: { cx: 318, cy: 74 }, opacity: 0 },
            {
              attr: { cx: 136, cy: 118 },
              opacity: 1,
              duration: 0.45,
              ease: 'power1.inOut',
            },
            '-=0.04'
          );
        }
      }
    },
    { dependencies: [labMode, lbArch, lbRequestsSent, reducedMotion] }
  );

  // Mathematically consistent TWO-WAY LB NIC I/O accounting (ingress + egress) per N × 10 MB responses:
  // DSR: 512 B ingress request + 532 B encapsulated egress packet = 1,044 B (~1.02 KB) per request
  // L7:  512 B ingress + 512 B proxied req + 10 MB backend->LB + 10 MB LB->client = ~20.0 MB per request
  const dsrTotalKb = (1044 * lbRequestsSent) / 1024;
  const l7TotalMb = 20 * lbRequestsSent + (1024 * lbRequestsSent) / (1024 * 1024);

  const linkLines: Array<{
    id: LinkId;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  }> = [
    { id: 'L1-S1', x1: 145, y1: 142, x2: 252, y2: 64 },
    { id: 'L1-S2', x1: 162, y1: 142, x2: 540, y2: 64 },
    { id: 'L2-S1', x1: 315, y1: 142, x2: 282, y2: 64 },
    { id: 'L2-S2', x1: 330, y1: 142, x2: 562, y2: 64 },
    { id: 'S1-L3', x1: 294, y1: 64, x2: 525, y2: 142 },
    { id: 'S1-L4', x1: 310, y1: 64, x2: 695, y2: 142 },
    { id: 'S2-L3', x1: 576, y1: 64, x2: 540, y2: 142 },
    { id: 'S2-L4', x1: 592, y1: 64, x2: 710, y2: 142 },
  ];

  const s1Total = stats.links['L1-S1'].delivered + stats.links['L2-S1'].delivered;
  const s2Total = stats.links['L1-S2'].delivered + stats.links['L2-S2'].delivered;

  return (
    <CustomLab
      title="4-Leaf × 2-Spine Clos Fabric & Load-Balancer Simulator"
      badge={labMode === 'clos' ? 'Clos Fabric (50G Links)' : 'L4 DSR vs L7 Proxy'}
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${labMode === 'clos' ? 'primary' : ''}`}
            onClick={() => setLabMode('clos')}
          >
            <Network size={13} /> A. Clos ECMP vs. Spraying
          </button>
          <button
            type="button"
            className={`step-btn ${labMode === 'lb' ? 'primary' : ''}`}
            onClick={() => setLabMode('lb')}
          >
            <ArrowRightLeft size={13} /> B. L4 DSR vs. L7 Proxy
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {labMode === 'clos' ? (
          <>
            {/* Mode A Controls */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${
                    policy === 'ecmp-collision' ? 'danger-active' : ''
                  }`}
                  onClick={() => {
                    setPolicy('ecmp-collision');
                    setPulseCount((c) => c + 1);
                  }}
                >
                  <AlertTriangle size={13} /> 5-Tuple ECMP (Uplink Collision)
                </button>
                <button
                  type="button"
                  className={`step-btn ${policy === 'ecmp-lucky' ? 'active' : ''}`}
                  onClick={() => {
                    setPolicy('ecmp-lucky');
                    setPulseCount((c) => c + 1);
                  }}
                >
                  <Shuffle size={13} /> 5-Tuple ECMP (Lucky Split)
                </button>
                <button
                  type="button"
                  className={`step-btn ${policy === 'spray' ? 'primary' : ''}`}
                  onClick={() => {
                    setPolicy('spray');
                    setPulseCount((c) => c + 1);
                  }}
                >
                  <Zap size={13} /> Per-Packet Spraying (Sec 7.2.2 Preview)
                </button>
              </div>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Leaf 1 Tx: 2×40G Elephants + 2×2G Mice = 84G / 100G Uplinks (+ 4G on Leaf 2)
              </span>
            </div>

            {/* SVG 4-Leaf x 2-Spine Clos Topology */}
            <div
              className="panel-box"
              style={{ padding: '0.5rem 0.7rem', background: 'var(--bg-code)' }}
            >
              <svg
                viewBox="0 0 840 202"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="4-Leaf by 2-Spine Clos datacenter fabric showing per-link 50 Gbps utilization and Leaf 1 to Spine 1 uplink collision"
              >
                {/* Dynamically Styled Bipartite Leaf-Spine Links */}
                {linkLines.map((ln) => {
                  const st = stats.links[ln.id];
                  const vis = getLinkVisual(st, isSpray);
                  return (
                    <line
                      key={ln.id}
                      x1={ln.x1}
                      y1={ln.y1}
                      x2={ln.x2}
                      y2={ln.y2}
                      stroke={vis.stroke}
                      strokeWidth={vis.strokeWidth}
                      opacity={vis.opacity}
                      strokeDasharray={isSpray && st.offered > 0 ? '6 4' : undefined}
                    />
                  );
                })}

                {/* Spine 1 Node */}
                <rect
                  x="175"
                  y="12"
                  width="190"
                  height="52"
                  rx="8"
                  fill={stats.l1ToS1.dropped > 0 ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                  stroke={stats.l1ToS1.dropped > 0 ? 'var(--danger)' : 'var(--ok)'}
                  strokeWidth="2"
                />
                <text
                  x="270"
                  y="31"
                  textAnchor="middle"
                  fontSize="11.2"
                  fontWeight="700"
                  fill={stats.l1ToS1.dropped > 0 ? 'var(--danger)' : 'var(--ok)'}
                >
                  Spine 1 (50G/port Switch)
                </text>
                <text
                  x="270"
                  y="49"
                  textAnchor="middle"
                  fontSize="9.6"
                  fontFamily="var(--font-mono)"
                  fontWeight="700"
                  fill="var(--text)"
                >
                  {s1Total}G forwarded · L1→S1:{' '}
                  {stats.l1ToS1.dropped > 0
                    ? `-${stats.l1ToS1.dropped}G DROP`
                    : `${stats.l1ToS1.offered}G OK`}
                </text>

                {/* Spine 2 Node */}
                <rect
                  x="475"
                  y="12"
                  width="190"
                  height="52"
                  rx="8"
                  fill={policy === 'ecmp-collision' ? 'var(--warn-soft)' : 'var(--ok-soft)'}
                  stroke={policy === 'ecmp-collision' ? 'var(--warn)' : 'var(--ok)'}
                  strokeWidth="2"
                />
                <text
                  x="570"
                  y="31"
                  textAnchor="middle"
                  fontSize="11.2"
                  fontWeight="700"
                  fill={policy === 'ecmp-collision' ? 'var(--warn)' : 'var(--ok)'}
                >
                  Spine 2 (50G/port Switch)
                </text>
                <text
                  x="570"
                  y="49"
                  textAnchor="middle"
                  fontSize="9.6"
                  fontFamily="var(--font-mono)"
                  fontWeight="700"
                  fill="var(--text)"
                >
                  {s2Total}G forwarded · L1→S2:{' '}
                  {policy === 'ecmp-collision'
                    ? `${stats.l1ToS2.offered}G (96% IDLE)`
                    : `${stats.l1ToS2.offered}G OK`}
                </text>

                {/* Animated Per-Link Badges on Leaf 1 Uplinks */}
                <g className="clos-pulse">
                  <rect
                    x="112"
                    y="84"
                    width="134"
                    height="20"
                    rx="10"
                    fill={
                      stats.l1ToS1.dropped > 0
                        ? 'var(--danger)'
                        : isSpray
                        ? 'var(--ok)'
                        : 'var(--accent)'
                    }
                  />
                  <text
                    x="179"
                    y="98"
                    textAnchor="middle"
                    fontSize="8.9"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {policy === 'ecmp-collision'
                      ? 'L1→S1: E1+E2+M1 (82G!)'
                      : policy === 'ecmp-lucky'
                      ? 'L1→S1: E1+M1 (42G)'
                      : 'L1→S1: 50% Spray (42G)'}
                  </text>
                </g>

                <g className="clos-pulse">
                  <rect
                    x="354"
                    y="84"
                    width="136"
                    height="20"
                    rx="10"
                    fill={
                      policy === 'ecmp-collision'
                        ? 'var(--warn)'
                        : isSpray
                        ? 'var(--ok)'
                        : 'var(--accent)'
                    }
                  />
                  <text
                    x="422"
                    y="98"
                    textAnchor="middle"
                    fontSize="8.9"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {policy === 'ecmp-collision'
                      ? 'L1→S2: M2 only (2G)'
                      : policy === 'ecmp-lucky'
                      ? 'L1→S2: E2+M2 (42G)'
                      : 'L1→S2: 50% Spray (42G)'}
                  </text>
                </g>

                {/* 4 Leaf Switches (ToRs) */}
                {[
                  { x: 78, name: 'Leaf 1 (ToR 1)', sub: 'Tx: E1(40G)+E2(40G)+M1,M2' },
                  { x: 248, name: 'Leaf 2 (ToR 2)', sub: 'Tx: M3(2G)+M4(2G)' },
                  { x: 458, name: 'Leaf 3 (ToR 3)', sub: 'Rx: Storage Node + RPC' },
                  { x: 628, name: 'Leaf 4 (ToR 4)', sub: 'Rx: Analytics Node + RPC' },
                ].map((leaf, idx) => (
                  <g key={leaf.name}>
                    <rect
                      x={leaf.x}
                      y="142"
                      width="138"
                      height="48"
                      rx="7"
                      fill="var(--bg-elevated)"
                      stroke={idx < 2 ? 'var(--accent-border)' : 'var(--purple-border)'}
                      strokeWidth="1.6"
                    />
                    <text
                      x={leaf.x + 69}
                      y="162"
                      textAnchor="middle"
                      fontSize="10.4"
                      fontWeight="700"
                      fill="var(--text)"
                    >
                      {leaf.name}
                    </text>
                    <text
                      x={leaf.x + 69}
                      y="178"
                      textAnchor="middle"
                      fontSize="8.4"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      {leaf.sub}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Per-Link Uplink Utilization Bars + Telemetry */}
            <div className="lab-grid-2">
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Leaf 1 Physical Uplink Utilization (50 Gbps / Link)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {[
                    { name: 'Link Leaf 1 → Spine 1', st: stats.l1ToS1 },
                    { name: 'Link Leaf 1 → Spine 2', st: stats.l1ToS2 },
                  ].map(({ name, st }) => {
                    const barPct = Math.min(100, (st.offered / LINK_CAP_GBPS) * 100);
                    const color =
                      st.dropped > 0
                        ? 'var(--danger)'
                        : st.utilPct < 20
                        ? 'var(--warn)'
                        : 'var(--ok)';
                    return (
                      <div key={name}>
                        <div
                          className="kv-row mono"
                          style={{ fontSize: '0.74rem', marginBottom: '0.16rem' }}
                        >
                          <span style={{ fontWeight: 700 }}>{name}</span>
                          <span style={{ color }}>
                            {st.offered} / {LINK_CAP_GBPS} Gbps ({st.utilPct}%)
                            {st.dropped > 0 ? ` — ${st.dropped}G DROPPED` : ''}
                          </span>
                        </div>
                        <div className="metric-track" style={{ height: 13 }}>
                          <div
                            className="metric-fill"
                            style={{ width: `${barPct}%`, background: color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Fabric Aggregate Telemetry
                </div>
                <div className="kv-list" style={{ fontSize: '0.77rem' }}>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Goodput Delivered</span>
                    <strong
                      className="mono"
                      style={{ color: isCongested ? 'var(--danger)' : 'var(--ok)' }}
                    >
                      {stats.totalDelivered} / {stats.totalOffered} Gbps (
                      {Math.round((stats.totalDelivered / stats.totalOffered) * 100)}%)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Uplink Queue Drops</span>
                    <strong
                      className="mono"
                      style={{ color: isCongested ? 'var(--danger)' : 'var(--ok)' }}
                    >
                      {stats.totalDropped} Gbps{' '}
                      {isCongested ? '(Elephants + Mouse M1 Hit!)' : '(Zero Loss)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Packet Ordering</span>
                    <strong className="mono" style={{ color: 'var(--text)' }}>
                      {isSpray
                        ? 'Out-of-order (handled by modern NICs, Sec 7.2.2)'
                        : 'In-order (Flow-Pinned 5-Tuple)'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Diagnostic Banner */}
            <div
              ref={bannerRef}
              className={`lab-banner ${
                isCongested ? 'lab-banner--danger' : 'lab-banner--ok'
              }`}
              style={{ padding: '0.48rem 0.78rem', fontSize: '0.79rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {isCongested ? (
                  <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                ) : (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                )}
                <span>
                  {policy === 'ecmp-collision' ? (
                    <>
                      <strong>Physical Uplink Collision (Leaf 1 → Spine 1):</strong> Both
                      40G elephants on Leaf 1 (plus innocent Mouse M1 = 82 Gbps) hashed onto
                      the single 50 Gbps <code>L1→S1</code> uplink →{' '}
                      <strong>32 Gbps dropped</strong> while sibling link <code>L1→S2</code>{' '}
                      sits at <strong>4% (2 Gbps)</strong>!
                    </>
                  ) : policy === 'ecmp-lucky' ? (
                    <>
                      <strong>ECMP Lucky Split (50% coin-flip odds):</strong> E1 hashed onto{' '}
                      <code>L1→S1</code> and E2 onto <code>L1→S2</code> (42 Gbps each, 0
                      drops). Changing one ephemeral port number or adding a 3rd elephant
                      triggers a collision immediately.
                    </>
                  ) : (
                    <>
                      <strong>Per-Packet Spraying (Sec 7.2.2 Preview):</strong> Leaf 1
                      sprays every flow&apos;s packets evenly across both uplinks →{' '}
                      <strong>42 Gbps / 42 Gbps (84% utilization, 0 drops)</strong>.
                      Handling the resulting out-of-order packets in NIC hardware is unpacked
                      in depth in Section 7.2.2.
                    </>
                  )}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Mode B: L4 DSR vs L7 Reverse Proxy */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${lbArch === 'dsr' ? 'primary' : ''}`}
                  onClick={() => {
                    setLbArch('dsr');
                    setLbRequestsSent(1);
                  }}
                >
                  <Zap size={13} /> L4 DSR (Maglev / Katran)
                </button>
                <button
                  type="button"
                  className={`step-btn ${lbArch === 'l7' ? 'primary' : ''}`}
                  onClick={() => {
                    setLbArch('l7');
                    setLbRequestsSent(1);
                  }}
                >
                  <Activity size={13} /> L7 Reverse Proxy (Envoy)
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => setLbRequestsSent((n) => n + 1)}
                >
                  <Play size={13} /> Send 10 MB Video GET (#{lbRequestsSent})
                </button>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => setLbRequestsSent(1)}
                >
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
            </div>

            {/* SVG Packet Path Diagram */}
            <div
              className="panel-box"
              style={{ padding: '0.5rem 0.7rem', background: 'var(--bg-code)' }}
            >
              <svg
                viewBox="0 0 820 190"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Packet flow comparison between L4 Direct Server Return and L7 Reverse Proxy"
              >
                <defs>
                  <marker
                    id="lbArrowBlue"
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                  <marker
                    id="lbArrowOk"
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                  </marker>
                  <marker
                    id="lbArrowDanger"
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                  </marker>
                </defs>

                {/* Client Node */}
                <rect
                  x="18"
                  y="78"
                  width="112"
                  height="74"
                  rx="8"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                  strokeWidth="1.8"
                />
                <text
                  x="74"
                  y="108"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="var(--text)"
                >
                  Client
                </text>
                <text
                  x="74"
                  y="126"
                  textAnchor="middle"
                  fontSize="9.2"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  203.0.113.42
                </text>
                <text
                  x="74"
                  y="141"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--accent)"
                >
                  GET /video.mp4
                </text>

                {/* Load Balancer Node (Top Center) */}
                <rect
                  x="318"
                  y="16"
                  width="184"
                  height="72"
                  rx="8"
                  fill={lbArch === 'dsr' ? 'var(--ok-soft)' : 'var(--warn-soft)'}
                  stroke={lbArch === 'dsr' ? 'var(--ok)' : 'var(--warn)'}
                  strokeWidth="2"
                />
                <text
                  x="410"
                  y="38"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill={lbArch === 'dsr' ? 'var(--ok)' : 'var(--warn)'}
                >
                  {lbArch === 'dsr'
                    ? 'L4 LB (Maglev / Katran)'
                    : 'L7 Proxy (Envoy / NGINX)'}
                </text>
                <text
                  x="410"
                  y="55"
                  textAnchor="middle"
                  fontSize="9.2"
                  fontFamily="var(--font-mono)"
                  fill="var(--text)"
                >
                  VIP: 198.51.100.10:443
                </text>
                <text
                  x="410"
                  y="73"
                  textAnchor="middle"
                  fontSize="8.6"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  {lbArch === 'dsr'
                    ? 'IPIP/GUE Encap (No Return!)'
                    : 'Terminates TLS + HTTP/2 (2× I/O)'}
                </text>

                {/* Backend Server Node */}
                <rect
                  x="678"
                  y="78"
                  width="124"
                  height="74"
                  rx="8"
                  fill="var(--bg-elevated)"
                  stroke="var(--purple-border)"
                  strokeWidth="1.8"
                />
                <text
                  x="740"
                  y="105"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="var(--text)"
                >
                  Backend Server
                </text>
                <text
                  x="740"
                  y="123"
                  textAnchor="middle"
                  fontSize="9.2"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  DIP: 10.42.1.7
                </text>
                <text
                  x="740"
                  y="139"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--purple)"
                >
                  {lbArch === 'dsr' ? 'lo: 198.51.100.10' : 'HTTP/2 Upstream'}
                </text>

                {/* Ingress Request Arrows */}
                <path
                  d="M 130 98 L 312 46"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  markerEnd="url(#lbArrowBlue)"
                />
                <text
                  x="202"
                  y="56"
                  textAnchor="middle"
                  fontSize="9.2"
                  fontFamily="var(--font-mono)"
                  fontWeight="650"
                  fill="var(--accent)"
                >
                  1. Request (512 B)
                </text>

                <path
                  d="M 502 46 L 672 98"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  markerEnd="url(#lbArrowBlue)"
                />
                <text
                  x="612"
                  y="56"
                  textAnchor="middle"
                  fontSize="9.2"
                  fontFamily="var(--font-mono)"
                  fontWeight="650"
                  fill="var(--accent)"
                >
                  {lbArch === 'dsr'
                    ? '2. IPIP Encap (532 B)'
                    : '2. Proxied HTTP (512 B)'}
                </text>

                {/* Response Arrows */}
                {lbArch === 'dsr' ? (
                  <>
                    <path
                      d="M 678 138 L 136 138"
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="4.2"
                      markerEnd="url(#lbArrowOk)"
                    />
                    <rect
                      x="284"
                      y="148"
                      width="252"
                      height="24"
                      rx="12"
                      fill="var(--ok-soft)"
                      stroke="var(--ok-border)"
                    />
                    <text
                      x="410"
                      y="164"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fontWeight="700"
                      fill="var(--ok)"
                    >
                      3. DIRECT RETURN: 10 MB (Src = VIP) — LB Bypassed!
                    </text>
                  </>
                ) : (
                  <>
                    <path
                      d="M 678 118 L 508 74"
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="3.8"
                      markerEnd="url(#lbArrowDanger)"
                    />
                    <text
                      x="614"
                      y="114"
                      textAnchor="middle"
                      fontSize="9.2"
                      fontFamily="var(--font-mono)"
                      fontWeight="700"
                      fill="var(--danger)"
                    >
                      3a. 10 MB → LB NIC
                    </text>

                    <path
                      d="M 318 74 L 136 118"
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="3.8"
                      markerEnd="url(#lbArrowDanger)"
                    />
                    <text
                      x="212"
                      y="114"
                      textAnchor="middle"
                      fontSize="9.2"
                      fontFamily="var(--font-mono)"
                      fontWeight="700"
                      fill="var(--danger)"
                    >
                      3b. 10 MB Re-TLS → Client
                    </text>

                    <rect
                      x="266"
                      y="148"
                      width="288"
                      height="24"
                      rx="12"
                      fill="var(--danger-soft)"
                      stroke="var(--danger-border)"
                    />
                    <text
                      x="410"
                      y="164"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fontWeight="700"
                      fill="var(--danger)"
                    >
                      Hairpin Return: 20 MB total LB NIC I/O per 10 MB response!
                    </text>
                  </>
                )}

                {/* Animated Packet Tokens Aligned Exactly to Arrow Paths */}
                <circle
                  ref={reqDotRef}
                  cx="130"
                  cy="98"
                  r="5"
                  fill="var(--accent)"
                  opacity={reducedMotion ? 0 : 1}
                />
                <circle
                  ref={fwdDotRef}
                  cx="502"
                  cy="46"
                  r="5"
                  fill="var(--accent)"
                  opacity={reducedMotion ? 0 : 1}
                />
                <circle
                  ref={retDot1Ref}
                  cx="678"
                  cy={lbArch === 'dsr' ? 138 : 118}
                  r="6.5"
                  fill={lbArch === 'dsr' ? 'var(--ok)' : 'var(--danger)'}
                  opacity={reducedMotion ? 0 : 1}
                />
                {lbArch === 'l7' && (
                  <circle
                    ref={retDot2Ref}
                    cx="318"
                    cy="74"
                    r="6.5"
                    fill="var(--danger)"
                    opacity={reducedMotion ? 0 : 1}
                  />
                )}
              </svg>
            </div>

            {/* L4 vs L7 Metrics */}
            <div className="lab-grid-3">
              <div className="panel-box" style={{ padding: '0.58rem 0.8rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
                  Total LB NIC I/O ({lbRequestsSent} × 10 MB)
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: lbArch === 'dsr' ? 'var(--ok)' : 'var(--danger)',
                  }}
                >
                  {lbArch === 'dsr'
                    ? `${dsrTotalKb.toFixed(1)} KB`
                    : `${l7TotalMb.toFixed(1)} MB`}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {lbArch === 'dsr'
                    ? '512 B in + 532 B encap out (~20,000× less than L7!)'
                    : '2× response payload (10 MB in + 10 MB out)'}
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.58rem 0.8rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
                  TLS &amp; HTTP/gRPC Visibility
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: lbArch === 'dsr' ? 'var(--warn)' : 'var(--ok)',
                  }}
                >
                  {lbArch === 'dsr' ? 'Opaque 5-Tuple Only' : 'Full L7 Inspection'}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {lbArch === 'dsr'
                    ? 'Cannot inspect URLs, headers, or retry HTTP 502s'
                    : 'Path routing, gRPC per-RPC LB, retries, rate limits'}
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.58rem 0.8rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
                  Production Pairing
                </div>
                <div
                  className="mono"
                  style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent)' }}
                >
                  Tier 1 (L4) → Tier 2 (L7)
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  Maglev/Katran fronts a horizontally scaled Envoy fleet
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
