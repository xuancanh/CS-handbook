import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'stampede-unprotected'
  | 'stampede-singleflight-lease'
  | 'failover-cold-collapse'
  | 'failover-safe-headroom';

type PredictionChoice = 'stable-slo-met' | 'bounded-degradation' | 'cascading-collapse';

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  family: 'stampede' | 'failover';
  subtitle: string;
  predictPrompt: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'stampede-unprotected': {
    id: 'stampede-unprotected',
    shortLabel: '1. Unprotected Stampede',
    title: 'Hot-Key Expiry Without Singleflight or Memcache Leases',
    family: 'stampede',
    subtitle: 'Key home_feed expires at 10,000 Requests Per Second (RPS) across 50 app pods; database handles 2,000 Queries Per Second (QPS) max',
    predictPrompt:
      'Hot key home_feed expires at 10,000 RPS with NO Singleflight or Memcache lease. What happens to PostgreSQL?',
    truth: 'cascading-collapse',
    stepSummaries: [
      'Steady state: 99% cache hit rate shields PostgreSQL at 100 Queries Per Second (QPS) (5% CPU). Commit your prediction above before triggering expiry at t = 0.',
      't = 0 ms Expiry: All 10,000 RPS miss simultaneously. With no Singleflight or Memcache lease, every pod fires SELECT * FROM feed_items at PostgreSQL.',
      't = 40 ms Pool Exhaustion: 10,000 concurrent queries overwhelm the 2,000-QPS DB capacity (CPU utilization ρ > 5.0). Connection pool queues block; late slow reads overwrite newer writes.',
      'Cascading Collapse: Retries multiply load further, pushing 99th Percentile Latency (P99) past 30 s and dropping health checks across the entire application tier.',
    ],
    verdictDetail:
      'Without coalescing or leases, one hot-key TTL expiration converts 10,000 RPS of O(1) RAM reads into an instant 5× DB overload.',
  },
  'stampede-singleflight-lease': {
    id: 'stampede-singleflight-lease',
    shortLabel: '2. Singleflight + Lease',
    title: 'In-Process Singleflight + Facebook Memcache 64-Bit Leases',
    family: 'stampede',
    subtitle: 'Same 10,000 RPS hot-key expiry protected by Singleflight per pod and Memcache lease tokens + hold-off',
    predictPrompt:
      'When home_feed expires at 10,000 RPS under Singleflight (200:1) + Memcache 64-bit leases, what happens to latency and DB CPU?',
    truth: 'stable-slo-met',
    stepSummaries: [
      'Steady state: 99% hit rate; Singleflight + Memcache 64-bit leases guard hot keys (optionally toggle XFetch early refresh above). Lock in your prediction first.',
      't = 0 ms Coalescing: Each of 50 pods collapses 200 concurrent threads into 1 Singleflight leader (50 misses total). Memcache grants lease L1 to Pod 1 and returns retry-hold-off to others.',
      't = 12 ms Safe Commit & Stale Guard: Pod 1 queries DB once (101 total DB QPS, 6% CPU). If a writer calls DELETE(home_feed) mid-flight, Memcache invalidates L1 and rejects stale SET.',
      'SLO (Service Level Objective) Preserved: Followers share the coalesced result or retry after a 10 ms backoff; DB stays flat at 6% CPU and 99th Percentile Latency (P99) stays under 25 ms.',
    ],
    verdictDetail:
      'Singleflight collapses intra-pod concurrency (200:1) while Memcache leases serialize cross-pod recomputation and block stale overwrites.',
  },
  'failover-cold-collapse': {
    id: 'failover-cold-collapse',
    shortLabel: '3. Cold Failover Collapse',
    title: 'Active-Active Evacuation at 65% Baseline + Cold Standby Cache',
    family: 'failover',
    subtitle: 'US-East (50k RPS) and US-West (50k RPS) each run at 65% CPU with 98% cache hit rate; US-East goes dark',
    predictPrompt:
      'Both regions run at 65% CPU (ρ = 0.65) with cold US-West standby cache for US-East sessions. What happens when Anycast shifts 100% of traffic?',
    truth: 'cascading-collapse',
    stepSummaries: [
      'Both regions run at 65% CPU utilization (ρ = 0.65) with warm 98% caches shielding each regional DB (20% DB CPU). Commit your prediction above before evacuation.',
      't = 0 s Instant Anycast Shift: US-West jumps from 50k RPS to 100k RPS overnight. Compute demand hits 130% capacity (ρ = 1.30 > 1.0 saturation cliff).',
      't = 10 s Cold-Cache Amplification: Displaced US-East user sessions miss US-West regional cache; hit rate drops from 98% to 35%, blasting US-West DB with 65× more read QPS ((2 × 0.65) / 0.02).',
      'Dual Saturation Collapse: Both US-West app pods (queueing cliff) and US-West database (cache-miss flood) fail health checks—turning a single-region outage into a global outage.',
    ],
    verdictDetail:
      'Running active-active above 50% utilization leaves zero N+1 failover headroom, and cold-cache misses amplify DB load by an order of magnitude.',
  },
  'failover-safe-headroom': {
    id: 'failover-safe-headroom',
    shortLabel: '4. N+1 Headroom + Shedding',
    title: '40% Steady-State Headroom + Pre-Warmed Cache + Load Shedding',
    family: 'failover',
    subtitle: 'US-East and US-West sized at ≤40% baseline CPU with cross-region async cache warming and priority shedding',
    predictPrompt:
      'With 40% baseline CPU (ρ = 0.40), pre-warmed standby caches, and priority load shedding, how does US-West handle US-East evacuation?',
    truth: 'bounded-degradation',
    stepSummaries: [
      'Steady state: Both regions run at 40% CPU (ρ = 0.40) and replicate hot-key metadata asynchronously so standby caches stay warm. Lock in your prediction above.',
      't = 0 s Controlled Evacuation: Anycast shifts US-East traffic to US-West. Compute utilization rises cleanly from 40% to 80% (ρ = 0.80, safely below the 1.0 saturation cliff).',
      't = 8 s Warm Cache + Priority Shedding: Pre-warmed cache holds hit rate at 94% (only 6× DB QPS instead of 65×). Gateway sheds low-priority batch/analytics calls to guard checkout 99th Percentile Latency (P99).',
      'Graceful Bounded Degradation: Core user traffic stays green within Service Level Objective (SLO); EU General Data Protection Regulation (GDPR)-pinned shards remain isolated in eu-central-1 without violating data residency.',
    ],
    verdictDetail:
      'Keeping steady-state ρ ≤ 0.40 per region (for 2-region N+1), pre-warming hot keys, and shedding non-critical tiers prevents cascading global collapse.',
  },
};

const STEP_LABELS = [
  '1. Steady State & Predict',
  '2. Trigger Event (t = 0)',
  '3. Propagation & Surge',
  '4. Outcome & Invariant',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'stable-slo-met', label: 'SLO Met (P99 < 25 ms)' },
  { id: 'bounded-degradation', label: 'Degraded but Stable' },
  { id: 'cascading-collapse', label: 'Cascading Collapse' },
];

export function MultiRegionFailoverLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('stampede-unprotected');
  const [step, setStep] = useState<number>(0); // Initialize cleanly at Step 0 for POE
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [enableXFetchJitter, setEnableXFetchJitter] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setEnableXFetchJitter(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.mr-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, enableXFetchJitter, reducedMotion] }
  );

  const isVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const bannerClass = !isVerdict
    ? ''
    : preset.truth === 'cascading-collapse'
    ? 'lab-banner--danger'
    : preset.truth === 'bounded-degradation'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  const renderStampedeSvg = () => {
    const protectedMode = presetId === 'stampede-singleflight-lease';
    const xfetchActive = protectedMode && enableXFetchJitter;
    const inStampede = !protectedMode && step >= 1;
    const recovered = protectedMode && step >= 2;

    const appOutQps =
      step === 0
        ? xfetchActive
          ? '102 QPS (XFetch warm)'
          : '100 QPS (warm)'
        : protectedMode
        ? xfetchActive
          ? step === 1
            ? '1 early refresh (no spike)'
            : '101 QPS (smooth)'
          : step === 1
          ? '50 pod leaders → 1 lease'
          : '101 QPS (stable)'
        : step === 1
        ? '10,000 QPS SURGE!'
        : '10,000+ QPS (OVERLOAD)';

    const dbCpu =
      step === 0
        ? '5% CPU'
        : protectedMode
        ? xfetchActive && step === 1
          ? '5.5% CPU (smoothed)'
          : '6% CPU (healthy)'
        : step === 1
        ? '98% CPU (spiking)'
        : '100% SATURATED ✗';

    const cacheLabel =
      step === 0
        ? xfetchActive
          ? 'Hit Rate: 99% (XFetch ON)'
          : 'Hit Rate: 99% (TTL > 0)'
        : protectedMode
        ? xfetchActive
          ? step === 1
            ? 'Refreshed BEFORE TTL=0'
            : '100% hit continuity'
          : step === 1
          ? 'Lease L1 issued (10 ms hold)'
          : 'L1 stored / stale blocked'
        : 'EXPIRED → 0% Hit Rate';

    return (
      <svg
        viewBox="0 0 840 310"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label={`Cache stampede simulation: ${preset.title}`}
      >
        <defs>
          <marker id="mr-lab-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
          <marker id="mr-lab-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
          <marker id="mr-lab-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Node 1: App Fleet */}
        <rect
          x="18"
          y="72"
          width="196"
          height="112"
          rx="10"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.8"
          className="mr-lab-anim"
        />
        <text x="116" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          50 App Pods
        </text>
        <text x="116" y="116" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          10,000 RPS incoming
        </text>
        <rect x="30" y="128" width="172" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="116" y="144" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={protectedMode ? 'var(--ok)' : 'var(--accent)'}>
          {protectedMode ? 'Singleflight: 200→1' : 'No Singleflight'}
        </text>
        <text x="116" y="170" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
          {xfetchActive ? 'XFetch early refresh ON' : 'Fixed TTL expiration'}
        </text>

        {/* Node 2: Memcache Tier */}
        <rect
          x="312"
          y="72"
          width="216"
          height="112"
          rx="10"
          fill={inStampede ? 'var(--danger-soft)' : recovered || protectedMode ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
          stroke={inStampede ? 'var(--danger)' : 'var(--teal)'}
          strokeWidth="1.8"
          className="mr-lab-anim"
        />
        <text x="420" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          Memcache Cluster
        </text>
        <text x="420" y="116" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={inStampede ? 'var(--danger)' : 'var(--teal)'}>
          Key: home_feed
        </text>
        <rect x="326" y="128" width="188" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="420" y="144" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={inStampede ? 'var(--danger)' : 'var(--text)'}>
          {cacheLabel}
        </text>
        <text x="420" y="170" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
          {protectedMode ? '64-bit lease + stale guard' : 'No lease / hold-off'}
        </text>

        {/* Node 3: PostgreSQL Primary */}
        <rect
          x="626"
          y="72"
          width="196"
          height="112"
          rx="10"
          fill={inStampede ? 'var(--danger-soft)' : 'var(--ok-soft)'}
          stroke={inStampede ? 'var(--danger)' : 'var(--ok)'}
          strokeWidth="1.8"
          className="mr-lab-anim"
        />
        <text x="724" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          PostgreSQL DB
        </text>
        <text x="724" y="116" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          Max safe: 2,000 QPS
        </text>
        <rect x="638" y="128" width="172" height="24" rx="5" fill="var(--bg-elevated)" stroke={inStampede ? 'var(--danger-border)' : 'var(--ok-border)'} />
        <text x="724" y="144" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={inStampede ? 'var(--danger)' : 'var(--ok)'}>
          {dbCpu}
        </text>
        <text x="724" y="170" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
          {inStampede ? 'Pool exhausted → 503s' : 'Connections healthy'}
        </text>

        {/* Connectors at y=128 */}
        <line
          x1="214"
          y1="128"
          x2="306"
          y2="128"
          stroke={protectedMode ? 'var(--ok)' : 'var(--accent)'}
          strokeWidth="2.2"
          markerEnd={protectedMode ? 'url(#mr-lab-ok)' : 'url(#mr-lab-acc)'}
        />
        <line
          x1="528"
          y1="128"
          x2="620"
          y2="128"
          stroke={inStampede ? 'var(--danger)' : 'var(--ok)'}
          strokeWidth={inStampede ? '3.4' : '2.2'}
          markerEnd={inStampede ? 'url(#mr-lab-bad)' : 'url(#mr-lab-ok)'}
        />

        {/* Edge-label pills routed ABOVE (y=36) and BELOW (y=194) connectors, clear of all node rects */}
        <rect x="190" y="36" width="146" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="263" y="50" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          {protectedMode ? (xfetchActive ? '1 early XFetch GET' : '50 GETs (coalesced)') : '10,000 GETs / sec'}
        </text>

        <rect x="498" y="36" width="158" height="22" rx="5" fill="var(--bg-elevated)" stroke={inStampede ? 'var(--danger-border)' : 'var(--ok-border)'} />
        <text x="577" y="50" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill={inStampede ? 'var(--danger)' : 'var(--ok)'}>
          {appOutQps}
        </text>

        <rect x="316" y="194" width="208" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="420" y="208" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {protectedMode ? 'Followers backoff 10 ms on lease' : 'All misses race DB & overwrite'}
        </text>

        {/* Bottom Telemetry Banner */}
        <rect x="18" y="232" width="804" height="66" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="34" y="255" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill={inStampede ? 'var(--danger)' : 'var(--ok)'}>
          Mode: {protectedMode ? (xfetchActive ? 'SINGLEFLIGHT + LEASE + XFETCH' : 'SINGLEFLIGHT + MEMCACHE 64-BIT LEASE') : 'UNPROTECTED LOOK-ASIDE'} · Step {step + 1}/4
        </text>
        <text x="34" y="276" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          DB QPS: {appOutQps} | DB CPU: {dbCpu} | P99 Latency: {inStampede ? '> 30,000 ms (TIMEOUT)' : '14 ms (SLO OK)'}
        </text>
      </svg>
    );
  };

  const renderFailoverSvg = () => {
    const safeMode = presetId === 'failover-safe-headroom';
    const isEvacuated = step >= 1;
    const isOverloaded = !safeMode && step >= 1;
    const isCollapsed = !safeMode && step >= 2;

    const usWestCpu =
      step === 0
        ? safeMode
          ? '40% CPU (ρ=0.40)'
          : '65% CPU (ρ=0.65)'
        : safeMode
        ? '80% CPU (ρ=0.80)'
        : '130% DEMAND (ρ=1.30!)';

    const hitRate =
      step === 0
        ? '98% Cache Hit'
        : safeMode
        ? '94% (Pre-warmed)'
        : step === 1
        ? '55% (Cooling...)'
        : '35% (COLD MISS STORM)';

    const dbStatus =
      step === 0
        ? '20% DB CPU'
        : safeMode
        ? '38% DB CPU (Batch shed)'
        : step === 1
        ? '85% DB CPU'
        : '100% LOCKED / DOWN ✗';

    return (
      <svg
        viewBox="0 0 840 310"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label={`Multi-region failover simulation: ${preset.title}`}
      >
        <defs>
          <marker id="mr-fo-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
          <marker id="mr-fo-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
          <marker id="mr-fo-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
          </marker>
        </defs>

        {/* Global Anycast Edge */}
        <rect x="18" y="74" width="170" height="110" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
        <text x="103" y="98" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
          BGP Anycast / DNS
        </text>
        <text x="103" y="118" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          100k RPS Global
        </text>
        <rect x="30" y="132" width="146" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="103" y="148" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill={isEvacuated ? 'var(--warn)' : 'var(--ok)'}>
          {isEvacuated ? '100% → US-West' : '50% East / 50% West'}
        </text>
        <text x="103" y="172" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
          EU GDPR isolated in EU
        </text>

        {/* US-East Region */}
        <rect
          x="252"
          y="34"
          width="244"
          height="78"
          rx="10"
          fill={isEvacuated ? 'var(--danger-soft)' : 'var(--ok-soft)'}
          stroke={isEvacuated ? 'var(--danger)' : 'var(--ok)'}
          strokeWidth="1.7"
          strokeDasharray={isEvacuated ? '5 3' : undefined}
        />
        <text x="374" y="57" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
          US-East (us-east-1)
        </text>
        <text x="374" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={isEvacuated ? 'var(--danger)' : 'var(--ok)'}>
          {isEvacuated ? 'POWER OUTAGE — OFFLINE (0 RPS)' : safeMode ? '40% CPU · 50k RPS · 98% Hit' : '65% CPU · 50k RPS · 98% Hit'}
        </text>
        <text x="374" y="96" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
          {isEvacuated ? 'BGP route withdrawn' : 'Active writer + warm cache'}
        </text>

        {/* US-West Region */}
        <rect
          x="252"
          y="138"
          width="284"
          height="92"
          rx="10"
          fill={isCollapsed ? 'var(--danger-soft)' : isOverloaded ? 'var(--warn-soft)' : 'var(--teal-soft)'}
          stroke={isCollapsed ? 'var(--danger)' : isOverloaded ? 'var(--warn)' : 'var(--teal)'}
          strokeWidth="1.9"
          className="mr-lab-anim"
        />
        <text x="394" y="160" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--text)">
          US-West (us-west-2)
        </text>
        <text x="394" y="179" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={isOverloaded ? 'var(--danger)' : 'var(--teal)'}>
          {usWestCpu} · {isEvacuated ? '100k RPS' : '50k RPS'}
        </text>
        <rect x="268" y="191" width="252" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="394" y="207" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={isCollapsed ? 'var(--danger)' : 'var(--ok)'}>
          {hitRate}
        </text>

        {/* US-West DB */}
        <rect
          x="604"
          y="138"
          width="218"
          height="92"
          rx="10"
          fill={isCollapsed ? 'var(--danger-soft)' : 'var(--ok-soft)'}
          stroke={isCollapsed ? 'var(--danger)' : 'var(--ok)'}
          strokeWidth="1.8"
          className="mr-lab-anim"
        />
        <text x="713" y="162" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
          US-West DB Primary
        </text>
        <rect x="618" y="176" width="190" height="26" rx="5" fill="var(--bg-elevated)" stroke={isCollapsed ? 'var(--danger-border)' : 'var(--ok-border)'} />
        <text x="713" y="193" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={isCollapsed ? 'var(--danger)' : 'var(--ok)'}>
          {dbStatus}
        </text>
        <text x="713" y="218" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
          {safeMode && isEvacuated ? 'Priority shedding guards P99' : isCollapsed ? 'Miss storm saturated IOPS' : 'Steady replication lag'}
        </text>

        {/* EU GDPR Pinning Callout Box (Top Right) */}
        <rect x="604" y="34" width="218" height="78" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
        <text x="713" y="57" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
          EU-Central (GDPR Pinned)
        </text>
        <text x="713" y="76" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          eu_pii stayed in eu-central-1
        </text>
        <text x="713" y="95" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
          Never fails over to US shards
        </text>

        {/* Connectors */}
        <line
          x1="188"
          y1="96"
          x2="246"
          y2="74"
          stroke={isEvacuated ? 'var(--danger)' : 'var(--ok)'}
          strokeWidth="2"
          strokeDasharray={isEvacuated ? '4 3' : undefined}
          markerEnd={isEvacuated ? 'url(#mr-fo-bad)' : 'url(#mr-fo-ok)'}
        />
        <line
          x1="188"
          y1="158"
          x2="246"
          y2="180"
          stroke={isOverloaded ? 'var(--danger)' : safeMode && isEvacuated ? 'var(--warn)' : 'var(--ok)'}
          strokeWidth={isEvacuated ? '3' : '2'}
          markerEnd={isOverloaded ? 'url(#mr-fo-bad)' : safeMode && isEvacuated ? 'url(#mr-fo-warn)' : 'url(#mr-fo-ok)'}
        />
        <line
          x1="536"
          y1="184"
          x2="598"
          y2="184"
          stroke={isCollapsed ? 'var(--danger)' : 'var(--ok)'}
          strokeWidth={isCollapsed ? '3.2' : '2'}
          markerEnd={isCollapsed ? 'url(#mr-fo-bad)' : 'url(#mr-fo-ok)'}
        />

        {/* Edge pill clear above connector */}
        <rect x="506" y="114" width="130" height="20" rx="5" fill="var(--bg-elevated)" stroke={isCollapsed ? 'var(--danger-border)' : 'var(--ok-border)'} />
        <text x="571" y="128" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill={isCollapsed ? 'var(--danger)' : 'var(--ok)'}>
          {isCollapsed ? '65× DB QPS!' : safeMode && isEvacuated ? '6× DB QPS (OK)' : '1× DB QPS'}
        </text>

        {/* Bottom Telemetry Banner */}
        <rect x="18" y="242" width="804" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="34" y="264" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={isCollapsed ? 'var(--danger)' : safeMode && isEvacuated ? 'var(--warn)' : 'var(--ok)'}>
          Failover State: {safeMode ? 'N+1 HEADROOM (40% BASELINE) + WARM CACHE + SHEDDING' : 'UNDER-PROVISIONED (65% BASELINE) + COLD CACHE'}
        </text>
        <text x="34" y="284" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          US-West Compute: {usWestCpu} | Cache: {hitRate} | DB: {dbStatus}
        </text>
      </svg>
    );
  };

  return (
    <CustomLab
      title="Interactive Lab: Cache Stampede Defense & Multi-Region Active-Active Failover"
      badge="POE Simulator"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
              setEnableXFetchJitter(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {PRESETS[id].shortLabel}
              </button>
            ))}
          </div>

          {preset.family === 'stampede' && (
            <button
              type="button"
              className={`step-btn ${enableXFetchJitter ? 'active' : ''}`}
              disabled={presetId === 'stampede-unprotected'}
              title={
                presetId === 'stampede-unprotected'
                  ? 'XFetch early refresh requires a lease/coalescing defense—switch to Preset 2 to toggle'
                  : 'Probabilistically refresh hot keys before TTL=0 to smooth the 50-pod miss spike'
              }
              onClick={() => setEnableXFetchJitter((v) => !v)}
            >
              {presetId === 'stampede-unprotected'
                ? 'XFetch + Jitter: Disabled (Baseline)'
                : enableXFetchJitter
                ? 'XFetch + Jitter: ON (Smoothed)'
                : 'Toggle: XFetch + Jitter'}
            </button>
          )}
        </div>

        {/* Step Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* Step-0 POE Prediction Question Directly Above Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.75rem',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <HelpCircle size={14} /> Predict Before Stepping:
            </span>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {preset.subtitle}
            </span>
          </div>

          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {preset.predictPrompt}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginRight: '0.15rem' }}>
              Predict:
            </span>
            {PREDICTION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main SVG Stage */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.79rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {preset.subtitle}
            </span>
          </div>

          {preset.family === 'stampede' ? renderStampedeSvg() : renderFailoverSvg()}
        </div>

        {/* Plain-English Lab Telemetry Legend */}
        <div
          className="panel-box"
          style={{
            padding: '0.45rem 0.7rem',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.5,
            background: 'var(--bg-subtle)',
          }}
        >
          <strong style={{ color: 'var(--text)' }}>Lab Metrics &amp; Terms:</strong>{' '}
          <strong>QPS</strong> = Queries Per Second (database load) ·{' '}
          <strong>P99</strong> = 99th Percentile Latency (tail ceiling) ·{' '}
          <strong>&rho; (rho)</strong> = CPU utilization (arrival rate &divide; capacity; &rho; &ge; 1.0 collapses) ·{' '}
          <strong>SLO</strong> = Service Level Objective (latency target, e.g. P99 &lt; 25 ms) ·{' '}
          <strong>GDPR</strong> = General Data Protection Regulation (EU data residency) ·{' '}
          <strong>BGP</strong> = Border Gateway Protocol (Anycast routing protocol withdrawing dead regions in 1–5 s)
        </div>

        {/* POE Step Summary & Verdict */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {isVerdict && preset.truth === 'stable-slo-met' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {isVerdict && preset.truth !== 'stable-slo-met' && (
                <AlertTriangle
                  size={17}
                  style={{ color: preset.truth === 'bounded-degradation' ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {isVerdict && (
              <div className="mono" style={{ fontSize: '0.77rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Your prediction differed — inspect Step 2–3'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
