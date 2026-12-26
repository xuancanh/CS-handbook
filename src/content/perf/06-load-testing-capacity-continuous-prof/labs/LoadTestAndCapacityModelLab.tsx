import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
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

type PresetId = 'co-gc-pause' | 'zipf-hotspot' | 'az-failover' | 'diff-flamegraph';
type PredictionChoice = 'closed-omission' | 'zipf-skew' | 'az-n1-knee' | 'ebpf-diff-reg';

interface TelemetryRow {
  label: string;
  value: string;
  tone: 'ok' | 'warn' | 'danger';
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  questionStem: string;
  truth: PredictionChoice;
  symptoms: {
    loadOrFleet: string;
    reportedP99: string;
    actualImpact: string;
    workloadSignal: string;
  };
  toggleLabel: string;
  defaultModeLabel: string;
  altModeLabel: string;
  telemetryDefault: TelemetryRow[];
  telemetryAlt: TelemetryRow[];
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  fixAction: string;
  cliCommand: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'closed-omission': 'Closed-Loop Coordinated Omission Hides GC Pause',
  'zipf-skew': 'Zipfian Hot-Key Skew Saturates Single Shard',
  'az-n1-knee': 'N+1 AZ Failover Exceeds 70% Queueing Knee',
  'ebpf-diff-reg': 'eBPF Differential Flame Graph Pinpoints O(N²) Regression',
};

const PRESETS: Record<PresetId, LabPreset> = {
  'co-gc-pause': {
    id: 'co-gc-pause',
    shortLabel: '1. Coordinated Omission (200 ms GC)',
    title: 'Closed-Loop VUs vs. Open-Loop Arrival Rate During a 200 ms GC Pause',
    questionStem:
      'A 10-second benchmark at 200 req/s hits a 200 ms Stop-The-World (STW) Garbage Collection (GC) pause. A 10 Virtual User (VU) closed-loop run reports 99th-percentile (P99) = 7.2 ms, yet production Service Level Objective (SLO) alerts fire. Predict why:',
    truth: 'closed-omission',
    symptoms: {
      loadOrFleet: 'Target 200 req/s · 10 s window',
      reportedP99: '7.2 ms (Closed-Loop VUs)',
      actualImpact: '212 ms P99 (Real User Traffic)',
      workloadSignal: '1 × 200 ms STW GC pause at t = 4.0 s',
    },
    toggleLabel: 'Load Generator Mode',
    defaultModeLabel: 'Closed-Loop (10 VUs, JMeter/ab)',
    altModeLabel: 'Open-Loop (200 req/s, k6/wrk2)',
    telemetryDefault: [
      { label: 'Requests sent during 200 ms pause', value: '0 new arrivals (10 VUs blocked)', tone: 'warn' },
      { label: 'Samples capturing the 200 ms stall', value: '10 / 1,970 = 0.51% (below P99!)', tone: 'danger' },
      { label: 'Reported P99 (with Coordinated Omission)', value: '7.2 ms (false green pass)', tone: 'danger' },
      { label: 'True user-experienced P99', value: '212 ms (29.4× under-reported)', tone: 'warn' },
    ],
    telemetryAlt: [
      { label: 'Requests arriving during 200 ms pause', value: '40 queued arrivals (200 req/s × 0.2 s)', tone: 'warn' },
      { label: 'Backlog drain wave after pause ends', value: 'Next ~35 requests queued behind stall', tone: 'warn' },
      { label: 'Open-Loop P99 (HdrHistogram corrected)', value: '212 ms (matches production SLO)', tone: 'ok' },
      { label: 'Coordinated Omission error gap', value: '0% omission (arrival clock decoupled)', tone: 'ok' },
    ],
    stepSummaries: [
      'A 10 VU closed-loop run reports P99 = 7.2 ms across a 200 ms STW GC pause, even though real users hit 212 ms P99. Select your prediction above before inspecting the request arrivals.',
      'In Closed-Loop mode, each Virtual User (VU) blocks waiting for its own stalled response before issuing the next request. Only 10 of 1,970 samples (0.51%) observe the 200 ms pause—too few to move P99! Toggle to Open-Loop to decouple arrivals.',
      'Open-Loop generators (k6 constant-arrival-rate, wrk2) maintain the 200 req/s schedule regardless of server stalls: 40 requests queue during the pause plus backlog drain, exposing the true 212 ms P99.',
      'Closed-Loop Coordinated Omission confirmed! Always benchmark latency-sensitive services with open-loop arrival pacing (k6 constant-arrival-rate or wrk2 -R) and HdrHistogram correction.',
    ],
    verdictSummary:
      'Closed-loop VUs synchronize with server stalls and omit the requests that should have arrived during the 200 ms pause, hiding tail failures below the P99 cutoff.',
    fixAction:
      'Switch to k6 constant-arrival-rate (or wrk2 -R200 -c64) with generous preAllocatedVUs, and verify connection-pool + DNS warm-up before the measurement window.',
    cliCommand: 'wrk2 -t4 -c64 -d30s -R200 --latency https://api.internal/checkout',
  },
  'zipf-hotspot': {
    id: 'zipf-hotspot',
    shortLabel: '2. Zipfian Skew vs. Uniform Keys',
    title: 'Synthetic Uniform Keys vs. Production Zipfian Hot-Key Skew (α = 0.99)',
    questionStem:
      'Staging passes 40,000 req/s at P99 = 4.2 ms using random Universally Unique Identifier (UUID) keys across 8 Redis/Database (DB) shards. Production traffic at 40,000 req/s collapses at P99 = 148 ms. Predict the root cause:',
    truth: 'zipf-skew',
    symptoms: {
      loadOrFleet: '40,000 req/s · 8 Shards (5k/shard cap)',
      reportedP99: '4.2 ms (Uniform Synthetic)',
      actualImpact: '148 ms P99 (Production Skew)',
      workloadSignal: 'Top 1% keys draw 38% of traffic',
    },
    toggleLabel: 'Key Distribution',
    defaultModeLabel: 'Uniform Synthetic (Staging)',
    altModeLabel: 'Zipfian α = 0.99 (Production)',
    telemetryDefault: [
      { label: 'Load on hottest shard (Shard 0)', value: '5,000 req/s (50% utilization)', tone: 'ok' },
      { label: 'L1 / Redis hot-key lock contention', value: '0.4% CAS retry rate', tone: 'ok' },
      { label: 'Staging P99 latency', value: '4.2 ms (misleadingly clean)', tone: 'warn' },
      { label: 'Cache hit ratio bias', value: 'Synthetic misses mask hot-shard CPU', tone: 'warn' },
    ],
    telemetryAlt: [
      { label: 'Load on hottest shard (Shard 0)', value: '15,200 req/s (38% total → 152% cap!)', tone: 'danger' },
      { label: 'Shards 1–7 utilization', value: '35% avg (idle while Shard 0 melts)', tone: 'warn' },
      { label: 'Production P99 latency', value: '148 ms (single-shard queue explosion)', tone: 'danger' },
      { label: 'Remediation impact (local L1 + key salting)', value: 'Shard 0 drops to 58% · P99 → 6.1 ms', tone: 'ok' },
    ],
    stepSummaries: [
      'Staging looks flat at 4.2 ms P99 across 8 shards, yet production melts at the same 40,000 req/s total throughput. Predict what breaks the uniform synthetic assumption.',
      'Uniform random keys spread 40k req/s evenly (5k req/s per shard). Real Zipfian traffic (p_k ∝ k^-0.99) concentrates 38% of requests onto Shard 0—exceeding its 10k req/s saturation ceiling while Shards 1–7 sit 65% idle!',
      'Telemetry confirms Shard 0 sits at 152% demand with lock contention and socket backlog while cluster-wide average CPU reads a deceptive 48%.',
      'Zipfian Hot-Key Skew confirmed! Inject Zipfian key distributions (or Envoy dark-traffic mirroring) into staging load tests and mitigate hot keys with bounded L1 caches or read-replica key salting.',
    ],
    verdictSummary:
      'Cluster-wide average utilization masks single-shard saturation when production keys follow a Zipfian power law instead of synthetic uniform IDs.',
    fixAction:
      'Replay real production key distributions (or Zipf α=0.99 generator in k6), add read-through in-process L1 micro-caching (TTL 500 ms), and salt ultra-hot counters.',
    cliCommand: 'k6 run --env KEY_DIST=zipf --env ZIPF_ALPHA=0.99 load_test.js',
  },
  'az-failover': {
    id: 'az-failover',
    shortLabel: '3. N+1 vs. N+2 AZ Failover',
    title: 'Availability Zone (AZ) Failover + Rolling Deploy Queueing Knee',
    questionStem:
      'A 3-AZ fleet runs comfortably at 52% peak CPU (P99 = 12 ms). During a routine 12% rolling deploy, one Availability Zone (AZ-c) fails and fleet P99 explodes to 185 ms. Predict why:',
    truth: 'az-n1-knee',
    symptoms: {
      loadOrFleet: 'Peak Load = 156% of 1-AZ Capacity',
      reportedP99: '12 ms steady-state (52% × 3 AZ)',
      actualImpact: '185 ms P99 on AZ-c loss + deploy',
      workloadSignal: 'Safe M/M/1 Knee ≤ 70% utilization',
    },
    toggleLabel: 'Redundancy Sizing',
    defaultModeLabel: 'N+1 Sizing (3 AZs @ 52% steady)',
    altModeLabel: 'N+2 Sizing (4 AZs @ 39% steady)',
    telemetryDefault: [
      { label: 'Surviving AZ load after AZ-c loss', value: '156% / 2 AZs = 78% base CPU', tone: 'warn' },
      { label: 'Plus 12% rolling deploy drain', value: '78% / 0.88 = 88.6% effective ρ', tone: 'danger' },
      { label: 'Queue wait factor 1 / (1 − ρ)', value: '8.8× service time (past 70% knee!)', tone: 'danger' },
      { label: 'Failover P99 latency', value: '185 ms (SLA breach + retry storm)', tone: 'danger' },
    ],
    telemetryAlt: [
      { label: 'Surviving AZ load after AZ-d loss', value: '156% / 3 AZs = 52% base CPU', tone: 'ok' },
      { label: 'Plus 12% rolling deploy drain', value: '52% / 0.88 = 59.1% effective ρ', tone: 'ok' },
      { label: 'Margin below 70% queueing knee', value: '+10.9% headroom preserved', tone: 'ok' },
      { label: 'Failover P99 latency', value: '16 ms (zero user-visible SLO breach)', tone: 'ok' },
    ],
    stepSummaries: [
      'A 3-AZ fleet sits at 52% CPU steady-state (well below the 70% knee), yet losing 1 AZ during a rolling deploy triggers a 185 ms P99 meltdown. Predict the capacity failure.',
      'In N+1 (3 AZs), losing 1 AZ shifts 156% capacity-units onto 2 AZs (78% base). Factoring in a 12% rolling deployment/canary drain pushes surviving hosts to ρ = 88.6%—far past the 70% non-linear queueing knee!',
      'At ρ = 0.886, M/M/1 queueing delay W = S · ρ/(1−ρ) explodes nearly 9×, triggering client timeouts and retry amplification. Toggle to N+2 Sizing (4 AZs) to inspect surviving headroom.',
      'N+1 AZ Failover Saturation confirmed! Mission-critical services require N+2 headroom (surviving 1 AZ loss PLUS concurrent maintenance/canary) plus adaptive load shedding at the 70% knee.',
    ],
    verdictSummary:
      'N+1 covers only single-AZ failure in isolation; adding a concurrent rolling deploy or traffic spike pushes surviving AZs past the 70% queueing knee into non-linear collapse.',
    fixAction:
      'Size peak fleet capacity for N+2 (ρ_failover+deploy ≤ 0.70), pause rollouts automatically on AZ degradation, and enforce adaptive LIFO load shedding above the knee.',
    cliCommand: 'capacity_calc --peak-rps 90000 --knee-rps 30000 --azs 4 --deploy-drain 0.12',
  },
  'diff-flamegraph': {
    id: 'diff-flamegraph',
    shortLabel: '4. eBPF Diff Flame Graph CI Gate',
    title: 'Always-On eBPF Continuous Profiling & Statistical Performance CI Gate',
    questionStem:
      'Release v4.18 adds +14% P99 latency in production amidst ±8% multi-tenant cloud Virtual Machine (VM) jitter, while 100 Hz ad-hoc Secure Shell (SSH) perf missed a 3 AM burst. Predict what isolates the culprit via Extended Berkeley Packet Filter (eBPF) Continuous Integration (CI) tooling:',
    truth: 'ebpf-diff-reg',
    symptoms: {
      loadOrFleet: 'Multi-tenant cloud VMs (±8% noise)',
      reportedP99: '+14% P99 shift (v4.17 → v4.18)',
      actualImpact: '3 AM 40 ms micro-bursts missed by SSH',
      workloadSignal: '19 Hz eBPF ORC/DWARF profiler (<0.7% CPU)',
    },
    toggleLabel: 'Profiling & CI Strategy',
    defaultModeLabel: 'Ad-Hoc 100 Hz perf + ±5% Mean Alert',
    altModeLabel: '19 Hz eBPF Diff Flame + Mann–Whitney U',
    telemetryDefault: [
      { label: '3 AM 40 ms micro-burst capture', value: '0 samples (no SSH session active)', tone: 'danger' },
      { label: 'Naive ±5% mean CI gate false-positive rate', value: '34% noisy-neighbor flakes', tone: 'danger' },
      { label: 'DWARF/ORC stack completeness', value: 'Truncated frames (-fomit-frame-pointer)', tone: 'warn' },
      { label: 'Root-cause time to isolate', value: 'Hours of manual reproduction', tone: 'warn' },
    ],
    telemetryAlt: [
      { label: '19 Hz fleet-wide eBPF CPU overhead', value: '0.62% CPU · 100% 3 AM burst capture', tone: 'ok' },
      { label: 'Diff Flame hotspot (validate_acl_rules)', value: '+18.4% CPU delta (red) · O(N²) loop', tone: 'danger' },
      { label: 'Mann–Whitney U rank-sum test (n=30)', value: 'p = 0.0004 (< 0.01) + E-Divisive shift', tone: 'ok' },
      { label: 'debuginfod + ORC/eh_frame symbolization', value: 'Full source lines without recompiling', tone: 'ok' },
    ],
    stepSummaries: [
      'A subtle +14% P99 regression shipped amidst ±8% noisy-neighbor VM jitter, and 3 AM micro-bursts vanished before engineers could SSH in. Predict the diagnostic architecture that catches it.',
      'Ad-hoc 100 Hz perf only records when someone manually attaches, missing 3 AM bursts, while naive ±5% CI thresholds flake on noisy cloud VMs. Toggle to 19 Hz Always-On eBPF + Diff Flame Graph.',
      'Always-on eBPF profiling (Parca/Pyroscope) samples at 19 Hz (<0.7% CPU) with eh_frame/ORC unwinding and debuginfod symbolization. Diffing before.folded vs. after.folded highlights validate_acl_rules() glowing deep red (+18.4%).',
      'eBPF Differential Flame Graph + Mann–Whitney U CI Gate confirmed! Non-parametric rank tests + E-Divisive change-point detection separate true O(N²) code regressions from VM noise.',
    ],
    verdictSummary:
      'Always-on 19 Hz eBPF profiling captures transient bursts across the fleet at <1% CPU, while differential flame graphs and Mann–Whitney U / change-point CI gates reject cloud noise.',
    fixAction:
      'Deploy Parca/Pyroscope eBPF agent at 19 Hz with debuginfod, generate differential flame graphs per canary, and gate CI on Mann–Whitney U (p < 0.01) + E-Divisive change points.',
    cliCommand: 'difffolded.pl -n v4.17.folded v4.18.folded | flamegraph.pl > diff_v418.svg',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. System Model View',
  '3. Telemetry & Math',
  '4. Verdict & Runbook',
] as const;

const TONE_COLOR: Record<TelemetryRow['tone'], string> = {
  ok: 'var(--ok)',
  warn: 'var(--warn)',
  danger: 'var(--danger)',
};

function LabDiagramSvg({
  presetId,
  step,
  altMode,
}: {
  presetId: PresetId;
  step: number;
  altMode: boolean;
}) {
  const revealed = step >= 1;
  const svgW = 820;
  const svgH = 224;

  if (!revealed) {
    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Locked diagnostic visualization awaiting prediction"
      >
        <rect
          x="10"
          y="8"
          width="800"
          height="208"
          rx="10"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1.4"
        />
        <rect
          x="44"
          y="46"
          width="732"
          height="132"
          rx="8"
          fill="var(--bg-subtle)"
          stroke="var(--accent-border)"
          strokeDasharray="6 4"
        />
        <text x="410" y="98" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
          Step 1 (Predict): Read the telemetry symptoms above and pick your hypothesis
        </text>
        <text x="410" y="124" textAnchor="middle" fontSize="11.2" fill="var(--text-muted)">
          Click &quot;Predict:&quot; above, then advance to Step 2 (System Model View) to reveal the timeline, shard skew, AZ saturation, or diff flame graph
        </text>
      </svg>
    );
  }

  if (presetId === 'co-gc-pause') {
    const isOpen = altMode;
    const ticks = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18];
    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Timeline of Closed-Loop Virtual User stall versus Open-Loop constant arrival queue during a 200 ms Garbage Collection pause"
      >
        <rect x="10" y="8" width="800" height="208" rx="10" fill="var(--bg-elevated)" stroke={isOpen ? 'var(--ok)' : 'var(--danger)'} strokeWidth="1.5" />
        <text x="26" y="29" fontSize="11.5" fontWeight="700" fill={isOpen ? 'var(--ok)' : 'var(--danger)'}>
          {isOpen
            ? 'Open-Loop Arrival Clock (200 req/s): Queue Builds During 200 ms GC Pause'
            : 'Closed-Loop 10 VUs: Arrival Clock Pauses With the Server (Coordinated Omission)'}
        </text>
        <text x="794" y="29" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {isOpen ? 'Reported P99 = 212 ms (Accurate)' : 'Reported P99 = 7.2 ms (29× False Green)'}
        </text>

        {/* GC Pause Band */}
        <rect x="275" y="42" width="160" height="122" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
        <text x="355" y="57" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
          200 ms STW GC Pause
        </text>

        {/* Arrival ticks */}
        <text x="26" y="86" fontSize="10.2" fontWeight="700" fill="var(--text)">
          Arrivals
        </text>
        <line x1="92" y1="82" x2="778" y2="82" stroke="var(--border-strong)" strokeWidth="1.4" />
        {ticks.map((idx) => {
          const x = 104 + idx * 36;
          const inPause = x >= 275 && x <= 435;
          if (!isOpen && inPause) {
            return (
              <g key={`omitted-${idx}`}>
                <circle cx={x} cy="82" r="5" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="2 2" />
                <text x={x} y="71" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
                  omitted
                </text>
              </g>
            );
          }
          return (
            <g key={`arr-${idx}`}>
              <circle cx={x} cy="82" r="5.5" fill={inPause ? 'var(--warn)' : 'var(--accent)'} />
            </g>
          );
        })}

        {/* Latency / Queue row */}
        <text x="26" y="132" fontSize="10.2" fontWeight="700" fill="var(--text)">
          Measured
        </text>
        <rect x="92" y="106" width="176" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="180" y="126" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
          Normal: 5 ms
        </text>
        <text x="180" y="141" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          fast service time
        </text>

        {isOpen ? (
          <>
            <rect x="278" y="106" width="320" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
            <text x="438" y="125" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
              40 Queued + 35 Drain Wave = 75 Slow Samples (3.8%)
            </text>
            <text x="438" y="141" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Waiting time W reaches 207 ms → P99 = 212 ms
            </text>
            <rect x="606" y="106" width="172" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="692" y="132" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
              Recovered: 5 ms
            </text>
          </>
        ) : (
          <>
            <rect x="282" y="106" width="146" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x="355" y="125" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
              Only 10 VUs Stall
            </text>
            <text x="355" y="141" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              10/1970 = 0.51% (&lt; 1%)
            </text>
            <rect x="442" y="106" width="336" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="610" y="126" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
              Resumed 10 VUs: 5 ms (No Drain Queue Logged)
            </text>
            <text x="610" y="141" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              P99 falls at 99th %ile → hides 200 ms stall!
            </text>
          </>
        )}

        <rect x="26" y="172" width="768" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="410" y="192" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
          {isOpen
            ? 'Open-Loop Invariant: Arrival rate λ = 200 req/s stays independent of server response time R → true queueing delay W captured.'
            : 'Coordinated Omission Bug: Closed-loop λ drops to 0 during the pause, biasing denominator & skipping the post-pause drain queue.'}
        </text>
      </svg>
    );
  }

  if (presetId === 'zipf-hotspot') {
    const isZipf = altMode;
    const shardPcts = isZipf ? [38, 17, 11, 9, 8, 7, 5, 5] : [12.5, 12.5, 12.5, 12.5, 12.5, 12.5, 12.5, 12.5];
    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="8-shard load distribution comparing Uniform synthetic keys versus Zipfian alpha=0.99 hot-key skew"
      >
        <rect x="10" y="8" width="800" height="208" rx="10" fill="var(--bg-elevated)" stroke={isZipf ? 'var(--danger)' : 'var(--accent)'} strokeWidth="1.5" />
        <text x="26" y="29" fontSize="11.5" fontWeight="700" fill={isZipf ? 'var(--danger)' : 'var(--accent)'}>
          {isZipf
            ? 'Production Zipfian Skew (α = 0.99): Shard 0 Hits 152% Capacity While Fleet Avg = 48%'
            : 'Staging Uniform Synthetic Keys: Balanced 12.5% Per Shard (Hides Hotspot Risk)'}
        </text>
        <text x="794" y="29" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Shard Safe Ceiling = 10,000 req/s (25% share)
        </text>

        {/* Safe ceiling dashed line */}
        <line x1="56" y1="86" x2="778" y2="86" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="5 3" />
        <text x="774" y="80" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
          25% Shard Saturation Ceiling (10k req/s)
        </text>

        {shardPcts.map((pct, i) => {
          const x = 66 + i * 90;
          const maxBarH = 110;
          const barH = Math.min(maxBarH, (pct / 42) * maxBarH);
          const y = 166 - barH;
          const hot = pct > 25;
          return (
            <g key={`shard-${i}`} className="load-lab-anim">
              <rect
                x={x}
                y={y}
                width="54"
                height={barH}
                rx="5"
                fill={hot ? 'var(--danger-soft)' : 'var(--accent-soft)'}
                stroke={hot ? 'var(--danger)' : 'var(--accent)'}
                strokeWidth="1.6"
              />
              <text
                x={x + 27}
                y={y - 6}
                textAnchor="middle"
                fontSize="9.8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={hot ? 'var(--danger)' : 'var(--text)'}
              >
                {pct}%
              </text>
              <text x={x + 27} y="182" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Shard {i}
              </text>
            </g>
          );
        })}

        <text x="410" y="204" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {isZipf
            ? 'Shard 0 receives 15,200 req/s (> 10,000 req/s ceiling) → P99 jumps from 4.2 ms to 148 ms despite 52% idle fleet CPU!'
            : 'All 8 shards receive 5,000 req/s (50% utilization) → synthetic staging benchmark gives false confidence.'}
        </text>
      </svg>
    );
  }

  if (presetId === 'az-failover') {
    const isN2 = altMode;
    const zones = isN2
      ? [
          { name: 'AZ-a', pct: '59.1%', state: 'Surviving + Deploy Drain', tone: 'ok' as const },
          { name: 'AZ-b', pct: '59.1%', state: 'Surviving + Deploy Drain', tone: 'ok' as const },
          { name: 'AZ-c', pct: '59.1%', state: 'Surviving (Healthy)', tone: 'ok' as const },
          { name: 'AZ-d', pct: '0%', state: 'FAILED (Offline)', tone: 'danger' as const },
        ]
      : [
          { name: 'AZ-a', pct: '88.6%', state: 'OVER KNEE (70% max!)', tone: 'danger' as const },
          { name: 'AZ-b', pct: '88.6%', state: 'OVER KNEE (70% max!)', tone: 'danger' as const },
          { name: 'AZ-c', pct: '0%', state: 'FAILED (Offline)', tone: 'warn' as const },
        ];
    const cardW = isN2 ? 174 : 236;
    const gap = isN2 ? 18 : 24;
    const startX = isN2 ? 32 : 34;

    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Availability Zone failover saturation comparing N+1 versus N+2 fleet sizing during rolling deploy"
      >
        <rect x="10" y="8" width="800" height="208" rx="10" fill="var(--bg-elevated)" stroke={isN2 ? 'var(--ok)' : 'var(--danger)'} strokeWidth="1.5" />
        <text x="26" y="29" fontSize="11.5" fontWeight="700" fill={isN2 ? 'var(--ok)' : 'var(--danger)'}>
          {isN2
            ? 'N+2 Fleet Sizing (4 AZs): Survives 1 AZ Failure + 12% Rolling Deploy Below 70% Knee'
            : 'N+1 Fleet Sizing (3 AZs): 1 AZ Failure + 12% Rolling Deploy Drives Surviving AZs to 88.6%'}
        </text>
        <text x="794" y="29" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          M/M/1 Safe Knee = 70%
        </text>

        {zones.map((z, idx) => {
          const x = startX + idx * (cardW + gap);
          const toneStroke = z.tone === 'ok' ? 'var(--ok)' : z.tone === 'danger' ? 'var(--danger)' : 'var(--warn)';
          const toneFill = z.tone === 'ok' ? 'var(--ok-soft)' : z.tone === 'danger' ? 'var(--danger-soft)' : 'var(--warn-soft)';
          return (
            <g key={z.name} className="load-lab-anim">
              <rect x={x} y="48" width={cardW} height="114" rx="8" fill={toneFill} stroke={toneStroke} strokeWidth="1.6" />
              <text x={x + cardW / 2} y="72" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {z.name}
              </text>
              <text x={x + cardW / 2} y="106" textAnchor="middle" fontSize="21" fontWeight="800" fontFamily="var(--font-mono)" fill={toneStroke}>
                {z.pct}
              </text>
              <text x={x + cardW / 2} y="140" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-secondary)">
                {z.state}
              </text>
            </g>
          );
        })}

        <rect x="26" y="174" width="768" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="410" y="193" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
          {isN2
            ? 'N+2 Math: 156% / 3 surviving AZs = 52% → ÷ 0.88 deploy headroom = 59.1% (P99 = 16 ms, 1/(1−ρ) = 2.4×)'
            : 'N+1 Collapse: 156% / 2 surviving AZs = 78% → ÷ 0.88 deploy headroom = 88.6% (P99 = 185 ms, 1/(1−ρ) = 8.8×)'}
        </text>
      </svg>
    );
  }

  // Preset 4: Differential Flame Graph
  const isEbpf = altMode;
  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
      role="img"
      aria-label="Differential flame graph from always-on 19 Hz eBPF profiling highlighting validate_acl_rules CPU regression"
    >
      <rect x="10" y="8" width="800" height="208" rx="10" fill="var(--bg-elevated)" stroke={isEbpf ? 'var(--ok)' : 'var(--warn)'} strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11.5" fontWeight="700" fill={isEbpf ? 'var(--ok)' : 'var(--warn)'}>
        {isEbpf
          ? '19 Hz Always-On eBPF Diff Flame Graph (before.folded vs. after.folded · < 0.7% CPU)'
          : '100 Hz On-Demand perf (Missed 3 AM Burst + Truncated Frames Without -fno-omit-frame-pointer)'}
      </text>
      <text x="794" y="29" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        {isEbpf ? 'Red = +CPU Regression · Blue = −CPU' : 'Missing 3 AM Samples'}
      </text>

      {isEbpf ? (
        <g className="load-lab-anim">
          {/* Bottom-up flame frames (classic inverted or bottom-up stack) */}
          <rect x="34" y="148" width="752" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="410" y="164" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
            runtime.goexit → net/http.(*conn).serve (0.0% delta)
          </text>

          <rect x="34" y="120" width="230" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="149" y="136" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
            parse_json() (−0.3%)
          </text>

          <rect x="270" y="120" width="380" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
          <text x="460" y="136" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            authorize_request() (+18.4% CPU delta)
          </text>

          <rect x="656" y="120" width="130" height="24" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x="721" y="136" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--teal)">
            zlib_gzip (−1.2%)
          </text>

          <rect x="286" y="92" width="348" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
          <text x="460" y="108" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            validate_acl_rules() (+18.4% · +340% samples)
          </text>

          <rect x="322" y="64" width="276" height="24" rx="4" fill="var(--danger)" fillOpacity="0.22" stroke="var(--danger)" strokeWidth="2" />
          <text x="460" y="80" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            strcmp_linear_scan() [O(N²) hot leaf]
          </text>

          <text x="410" y="196" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
            eBPF ORC/eh_frame unwinder + debuginfod symbolized 100% of frames; Mann–Whitney U p = 0.0004 confirms real regression!
          </text>
        </g>
      ) : (
        <g className="load-lab-anim">
          <rect x="34" y="54" width="752" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
          <text x="410" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
            No Samples Captured for 03:14 UTC 40 ms Micro-Burst + Unusable [unknown] Stacks
          </text>
          <text x="410" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            perf record -F 99 only ran manually at 09:30 UTC; stripped binaries lack Frame Pointers → broken stacks
          </text>
          <text x="410" y="142" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
            CI ±5% mean gate triggered 34% false-positive rollbacks due to multi-tenant noisy neighbors
          </text>
          <text x="410" y="196" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Toggle Profiling Strategy above to inspect 19 Hz Always-On eBPF + Differential Flame Graph + Mann–Whitney U gate.
          </text>
        </g>
      )}
    </svg>
  );
}

export function LoadTestAndCapacityModelLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('co-gc-pause');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [altMode, setAltMode] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showTelemetry = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const activeTelemetry = altMode ? preset.telemetryAlt : preset.telemetryDefault;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setAltMode(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.load-lab-anim',
        { opacity: 0.55, y: 5 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, altMode, reducedMotion] }
  );

  return (
    <CustomLab
      title="Interactive Lab: Load Generation, AZ Failover Capacity & eBPF Diff Profiling"
      badge="Staff Lab · POE"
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
              setAltMode(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Presets */}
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

        {/* Step Navigation Pills */}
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

        {/* Symptom Strip (Step 0+) */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '0.45rem',
            fontSize: '0.76rem',
          }}
        >
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Load / Fleet: </span>
            <strong className="mono">{preset.symptoms.loadOrFleet}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Reported P99: </span>
            <strong className="mono" style={{ color: 'var(--warn)' }}>
              {preset.symptoms.reportedP99}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Actual Impact: </span>
            <strong className="mono" style={{ color: 'var(--danger)' }}>
              {preset.symptoms.actualImpact}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Signal: </span>
            <strong className="mono">{preset.symptoms.workloadSignal}</strong>
          </div>
        </div>

        {/* Prediction Question Stem Directly Above Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: prediction === null ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 600, marginBottom: '0.4rem' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(Object.keys(PREDICTION_LABELS) as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {PREDICTION_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Primary Visual */}
        <div className="panel-box load-lab-anim" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.77rem',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Activity size={14} style={{ color: 'var(--accent)' }} />
              <strong className="mono">{preset.title}</strong>
            </div>
            {step >= 1 && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {preset.toggleLabel}:
                </span>
                <button
                  type="button"
                  className={`step-btn ${!altMode ? 'active' : ''}`}
                  onClick={() => setAltMode(false)}
                >
                  {preset.defaultModeLabel}
                </button>
                <button
                  type="button"
                  className={`step-btn ${altMode ? 'active' : ''}`}
                  onClick={() => setAltMode(true)}
                >
                  {preset.altModeLabel}
                </button>
              </div>
            )}
          </div>
          <LabDiagramSvg presetId={presetId} step={step} altMode={altMode} />
        </div>

        {/* Telemetry & Math Breakdown (Step 2+) */}
        <div className="panel-box load-lab-anim" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.77rem' }}>
              Quantitative Capacity &amp; Profiler Telemetry
            </strong>
            <span className="status-pill">{showTelemetry ? 'Live Telemetry' : 'Hidden until Step 3'}</span>
          </div>
          {showTelemetry ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '0.4rem',
              }}
            >
              {activeTelemetry.map((row) => (
                <div
                  key={row.label}
                  style={{
                    padding: '0.4rem 0.55rem',
                    borderRadius: 6,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    fontSize: '0.74rem',
                  }}
                >
                  <div style={{ color: 'var(--text-muted)', marginBottom: '0.12rem' }}>{row.label}</div>
                  <div className="mono" style={{ fontWeight: 700, color: TONE_COLOR[row.tone] }}>
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              Advance to <strong>Step 3 (Telemetry &amp; Math)</strong> to inspect exact request counts, queue-knee utilization, and Mann–Whitney U p-values.
            </div>
          )}
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner ${showVerdict ? 'lab-banner--ok' : ''}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                style={{
                  paddingTop: '0.35rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.28rem',
                  fontSize: '0.78rem',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span>
                    <strong>Verdict:</strong> {preset.verdictSummary}
                  </span>
                  {prediction !== null && (
                    <span
                      className="mono"
                      style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}
                    >
                      {predictionMatched
                        ? 'Prediction matched ✓'
                        : `Your prediction (${PREDICTION_LABELS[prediction]}) differed`}
                    </span>
                  )}
                </div>
                <div>
                  <strong>Staff Remediation:</strong> {preset.fixAction}
                </div>
                <div className="mono" style={{ color: 'var(--accent)', fontSize: '0.74rem' }}>
                  $ {preset.cliCommand}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
