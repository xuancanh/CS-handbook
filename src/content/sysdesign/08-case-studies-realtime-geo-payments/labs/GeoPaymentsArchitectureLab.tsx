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
  | 'geo-single-cell'
  | 'geo-h3-kring'
  | 'ledger-hot-row'
  | 'ledger-sub-sharded';

type PredictionChoice = 'slo-met' | 'geo-miss' | 'row-contention';

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  domain: 'geo' | 'ledger';
  title: string;
  subtitle: string;
  predictPrompt: string;
  truth: PredictionChoice;
  geoMode: 'single-geohash' | 'h3-kring';
  ledgerMode: 'single-row' | 'sub-sharded';
  geoStatus: [string, string, string, string];
  dispatchLockStatus: [string, string, string, string];
  ledgerThroughput: [string, string, string, string];
  ledgerLockWait: [string, string, string, string];
  p99Outcome: [string, string, string, string];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'geo-single-cell': {
    id: 'geo-single-cell',
    shortLabel: '1. Geohash-6 Single Cell',
    domain: 'geo',
    title: 'Geospatial Dispatch: Exact Geohash-6 Cell Lookup Near Boundary',
    subtitle: 'Rider stands 60 m from cell border (9q8yyk); nearest driver is 60 m away in neighbor cell 9q8yym',
    predictPrompt:
      'A rider stands 60 m from a Geohash-6 meridian boundary while an available driver sits 60 m away in adjacent cell 9q8yym. Dispatch queries only WHERE geohash = rider_cell. What happens?',
    truth: 'geo-miss',
    geoMode: 'single-geohash',
    ledgerMode: 'sub-sharded',
    geoStatus: [
      'Cell 9q8yyk queried (0 neighbors)',
      '100 m radius stays in 9q8yyk',
      'Driver in 9q8yym excluded!',
      '0 drivers matched ✗',
    ],
    dispatchLockStatus: [
      'Redis SETNX lease idle',
      'No candidate IDs returned',
      'Retry expands radius slowly',
      'False "No Drivers Nearby" ✗',
    ],
    ledgerThroughput: [
      '4,000 TPS healthy (K=64)',
      '62.5 TPS/bucket',
      'Zero row lock stalls',
      '4,000 TPS steady ✓',
    ],
    ledgerLockWait: ['0.4 ms', '0.4 ms', '0.4 ms', '0.4 ms'],
    p99Outcome: ['18 ms', '42 ms (miss)', '190 ms (fallback)', 'No Match Found ✗'],
    stepSummaries: [
      'Steady state: Geohash-6 partitions the city into ~1.2 km × 0.6 km rectangles. Commit your prediction above before the rider requests a ride.',
      't = 0 ms Spatial Lookup: Rider query hashes to cell 9q8yyk. Without neighbor expansion, the query scans only the rider cell key in RAM.',
      't = 12 ms Boundary Cliff: Driver D-402 is physically 120 m away across the street, but sits inside cell 9q8yym and is invisible to a single-cell lookup.',
      'Boundary Miss (0 Drivers Found): Even with an idle driver 120 m away, single-cell Geohash drops the match and forces a slow fallback scan.',
    ],
    verdictDetail:
      'Space-filling Geohash curves have hard boundary discontinuities; exact-cell queries miss nearby drivers across borders unless all neighbors are scanned.',
  },
  'geo-h3-kring': {
    id: 'geo-h3-kring',
    shortLabel: '2. H3 Hex kRing(1) + Lock',
    domain: 'geo',
    title: 'Uber H3 Hexagonal kRing(1) Lookup + Atomic Redis Dispatch Lease',
    subtitle: 'H3 Resolution-8 (edge 461 m) queries 7 equidistant hexes + acquires SETNX driver lease before DB trip insert',
    predictPrompt:
      'Dispatch queries Uber H3 Res-8 kRing(1) (center + 6 equidistant neighbors) and guards driver assignment with an atomic Redis SETNX lease. What is the outcome?',
    truth: 'slo-met',
    geoMode: 'h3-kring',
    ledgerMode: 'sub-sharded',
    geoStatus: [
      'H3 Res-8 cell + 6 neighbors ready',
      'kRing(1) returns 7 uniform hexes',
      'Driver D-402 ranked #1 (ETA 2m)',
      '7-hex ring matched cleanly ✓',
    ],
    dispatchLockStatus: [
      'Lease key free (TTL 15 s)',
      'SET driver:402 trip_88 NX PX 15000',
      'Competing Rider B rejected (0)',
      'Single-winner lease locked ✓',
    ],
    ledgerThroughput: [
      '4,000 TPS healthy (K=64)',
      '62.5 TPS/bucket',
      'Trip auth hold recorded',
      '4,000 TPS steady ✓',
    ],
    ledgerLockWait: ['0.4 ms', '0.4 ms', '0.4 ms', '0.4 ms'],
    p99Outcome: ['18 ms', '21 ms', '24 ms', '26 ms (< 100 ms SLO)'],
    stepSummaries: [
      'Steady state: Each H3 Res-8 hexagon has 6 equidistant neighbors (no √2 diagonal corner spike). Commit your prediction above before dispatching.',
      't = 0 ms kRing(1) Expansion: Dispatch queries the 7 H3 cell buckets in parallel in RAM, finding Driver D-402 across the boundary in 2 ms.',
      't = 14 ms Atomic Fence: Two riders request D-402 simultaneously. Redis SET NX PX 15000 grants the lease to Trip #88 and rejects the second caller.',
      'SLO Met (26 ms P99): Equidistant hexagonal neighbors eliminate boundary misses while the atomic lease prevents double-booking.',
    ],
    verdictDetail:
      'H3 kRing(1) eliminates corner bias with 6 uniform neighbors, and an atomic NX lease prevents two riders from booking the same driver.',
  },
  'ledger-hot-row': {
    id: 'ledger-hot-row',
    shortLabel: '3. Hot Merchant Row Lock',
    domain: 'ledger',
    title: 'Double-Entry Ledger: Single-Row Hot Merchant Contention',
    subtitle: 'Flash sale sends 4,000 captures/sec to one acct_merchant row with SELECT ... FOR UPDATE (4 ms lock hold)',
    predictPrompt:
      'A flash sale sends 4,000 captures/sec into one merchant balance row guarded by SELECT ... FOR UPDATE (4 ms commit time). What breaks first?',
    truth: 'row-contention',
    geoMode: 'h3-kring',
    ledgerMode: 'single-row',
    geoStatus: [
      'H3 kRing(1) dispatch healthy',
      '2,000 trips/s normal',
      'Dispatch layer idle headroom',
      'Geo tier healthy ✓',
    ],
    dispatchLockStatus: [
      'Driver leases healthy',
      'SETNX < 1 ms',
      'No dispatch contention',
      'Dispatch healthy ✓',
    ],
    ledgerThroughput: [
      'Max ceiling = 1/4ms = 250 TPS',
      '4,000 TPS hits 1 row lock!',
      '250 TPS drained; 3,750/s queued',
      '250 TPS cap (16× overload) ✗',
    ],
    ledgerLockWait: ['0.4 ms', '180 ms queue', '2,400 ms lock wait', '> 8,500 ms timeouts ✗'],
    p99Outcome: ['18 ms', '210 ms', '2,650 ms', 'Pool Exhausted (> 8 s) ✗'],
    stepSummaries: [
      'Steady state: Under Serialized Row Locking (4 ms tx hold + WAL fsync), one account row cannot exceed 1 / 0.004 = 250 TPS. Commit your prediction above.',
      't = 0 s Flash Sale Burst: 4,000 captures/sec all lock the same acct_amazon primary-key row via SELECT ... FOR UPDATE.',
      't = 3 s Connection Pool Starvation: Row lock queue grows by +3,750 waiting transactions every second; PostgreSQL connection pool hits 100% saturation.',
      'Hot-Row Lock Collapse (> 8.5 s P99): Payment captures time out, PSP webhooks retry, and healthy merchants sharing the same DB pool suffer collateral outages.',
    ],
    verdictDetail:
      'Serializing 4,000 TPS on a single mutable balance row hits Little’s Law wall at 1 / t_lock = 250 TPS and exhausts the DB connection pool.',
  },
  'ledger-sub-sharded': {
    id: 'ledger-sub-sharded',
    shortLabel: '4. Sub-Ledger Sharding (SOTA)',
    domain: 'ledger',
    title: 'Double-Entry Ledger: K=64 Sub-Account Sharding + Idempotent Postings',
    subtitle: 'Route 4,000 captures/s across acct_merchant#00..#63 via hash(tx_id) % 64 + immutable ΣDebits = ΣCredits',
    predictPrompt:
      'With 4,000 captures/sec spread across K = 64 merchant sub-accounts (62.5 TPS/bucket) and append-only postings, how do lock wait and invariant integrity behave?',
    truth: 'slo-met',
    geoMode: 'h3-kring',
    ledgerMode: 'sub-sharded',
    geoStatus: [
      'H3 kRing(1) dispatch healthy',
      '7-hex neighbor ring ready',
      'Rider & driver matched in 2 ms',
      'Geo tier healthy ✓',
    ],
    dispatchLockStatus: [
      'Atomic SETNX lease ready',
      'Single-winner lease granted',
      'Idempotency key verified',
      'No double-booking / charge ✓',
    ],
    ledgerThroughput: [
      '64 buckets × 250 = 16,000 TPS cap',
      '4,000 TPS → 62.5 TPS/bucket',
      'Append-only postings committed',
      '4,000 TPS (< 25% bucket cap) ✓',
    ],
    ledgerLockWait: ['0.4 ms', '1.2 ms', '1.4 ms', '1.5 ms (zero stall) ✓'],
    p99Outcome: ['16 ms', '18 ms', '21 ms', '22 ms (< 100 ms SLO)'],
    stepSummaries: [
      'Steady state: K = 64 sub-ledger buckets scale serial throughput ceiling from 250 TPS to 64 × 250 = 16,000 TPS. Commit your prediction above.',
      't = 0 ms Sub-Shard Route: Each payment hashes to bucket b = hash(payment_id) % 64, writing balanced DEBIT customer / CREDIT merchant#b postings.',
      't = 12 ms Zero Contention: Each sub-account sees only 62.5 TPS—well below its 250 TPS lock ceiling—while ΣDebits - ΣCredits = 0 holds on every journal tx.',
      'SLO Met (22 ms P99): Asynchronous T+1 sweep aggregates all 64 sub-buckets into the merchant master settlement account without touching the hot write path.',
    ],
    verdictDetail:
      'Splitting hot accounts into K sub-ledger buckets multiplies write concurrency by K while preserving strict double-entry ΣDebits = ΣCredits invariants.',
  },
};

const STEP_LABELS = [
  '1. Steady State & Predict',
  '2. Incoming Burst / Request',
  '3. Index / Lock Execution',
  '4. Telemetry & Verdict',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'slo-met', label: 'SLO Met (< 100 ms · Exact Match & Balance)' },
  { id: 'geo-miss', label: 'Boundary Miss (0 Drivers Found)' },
  { id: 'row-contention', label: 'Hot-Row Lock Queue Collapse (> 8 s)' },
];

export function GeoPaymentsArchitectureLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('geo-single-cell');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [guardOn, setGuardOn] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.gp-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, guardOn, reducedMotion] }
  );

  const isVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const bannerClass = !isVerdict
    ? ''
    : preset.truth === 'slo-met' && guardOn
    ? 'lab-banner--ok'
    : preset.truth === 'slo-met' && !guardOn
    ? 'lab-banner--danger'
    : 'lab-banner--danger';

  const geoTone =
    step === 0
      ? 'var(--accent)'
      : preset.geoMode === 'single-geohash'
      ? 'var(--danger)'
      : !guardOn && preset.domain === 'geo' && step >= 2
      ? 'var(--warn)'
      : 'var(--ok)';

  const ledgerTone =
    step === 0
      ? 'var(--accent)'
      : preset.ledgerMode === 'single-row'
      ? 'var(--danger)'
      : !guardOn && preset.domain === 'ledger' && step >= 2
      ? 'var(--warn)'
      : 'var(--ok)';

  const effectiveP99 =
    !guardOn && preset.truth === 'slo-met' && step >= 2
      ? preset.domain === 'geo'
        ? 'DOUBLE-BOOKED ✗'
        : 'DOUBLE-CHARGED ✗'
      : preset.p99Outcome[step];

  return (
    <CustomLab
      title="Geospatial Dispatch (Geohash vs. H3) & Double-Entry Ledger Sharding Lab"
      badge="POE Design Lab"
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
              setGuardOn(true);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Guard Toggle */}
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

          <button
            type="button"
            className={`step-btn ${guardOn ? 'active' : ''}`}
            onClick={() => setGuardOn((v) => !v)}
            title="Toggle atomic dispatch SETNX lease and payment Idempotency-Key guard"
          >
            {guardOn ? 'Fence & Idempotency Guard: ON' : 'Fence & Idempotency Guard: OFF'}
          </button>
        </div>

        {/* Step Pills */}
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

        {/* Prediction Question Stem Directly Above Predict Buttons */}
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

        {/* Dual-Domain Architecture SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.79rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span
              className="mono"
              style={{
                fontSize: '0.72rem',
                color:
                  step === 0
                    ? 'var(--accent)'
                    : preset.truth === 'slo-met' && guardOn
                    ? 'var(--ok)'
                    : 'var(--danger)',
                fontWeight: 700,
              }}
            >
              Outcome P99: {effectiveP99}
            </span>
          </div>

          <svg
            viewBox="0 0 840 318"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Simulation of ${preset.title}`}
          >
            {/* Left Container: Geospatial Spatial Index & Dispatch Lock */}
            <rect x="12" y="12" width="398" height="294" rx="10" fill="var(--bg-elevated)" stroke={geoTone} strokeWidth="1.6" />
            <rect x="12" y="12" width="398" height="32" rx="10" fill={preset.geoMode === 'single-geohash' && step >= 1 ? 'var(--danger-soft)' : 'var(--accent-soft)'} />
            <text x="211" y="33" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={geoTone}>
              GEO DISPATCH · {preset.geoMode === 'single-geohash' ? 'Exact Geohash-6' : 'H3 Hex kRing(1) + Lock'}
            </text>

            {/* Spatial Grid Visualization Box */}
            <rect className="gp-lab-anim" x="26" y="56" width="370" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

            {preset.geoMode === 'single-geohash' ? (
              <g>
                {/* Left Square Cell: 9q8yyk (queried) */}
                <rect
                  x="62"
                  y="72"
                  width="138"
                  height="88"
                  rx="4"
                  fill={step >= 1 ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                  stroke="var(--accent)"
                  strokeWidth="1.8"
                />
                <text x="131" y="90" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  9q8yyk (Queried)
                </text>
                {/* Rider Pin near right edge */}
                <circle cx="182" cy="118" r="8" fill="var(--accent)" />
                <text x="182" y="121" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">
                  R
                </text>
                <text x="131" y="146" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
                  60 m from border
                </text>

                {/* Right Square Cell: 9q8yym (unqueried neighbor) */}
                <rect
                  x="208"
                  y="72"
                  width="138"
                  height="88"
                  rx="4"
                  fill={step >= 2 ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
                  stroke={step >= 2 ? 'var(--danger)' : 'var(--border-strong)'}
                  strokeDasharray="4 3"
                  strokeWidth="1.5"
                />
                <text x="277" y="90" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--danger)' : 'var(--text-muted)'}>
                  9q8yym (Skipped!)
                </text>
                {/* Driver Pin just across border */}
                <circle cx="226" cy="118" r="8" fill="var(--ok)" />
                <text x="226" y="121" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">
                  D
                </text>
                <text x="277" y="146" textAnchor="middle" fontSize="8.3" fill={step >= 2 ? 'var(--danger)' : 'var(--text-muted)'}>
                  120 m away — MISSED
                </text>
              </g>
            ) : (
              <g>
                {/* H3 Hex Cluster (Center + 6 Ring Neighbors) */}
                {/* Top & Bottom neighbors */}
                <polygon points="181,64 203,64 214,81 203,98 181,98 170,81" fill={step >= 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok)" strokeWidth="1.3" />
                <polygon points="181,134 203,134 214,151 203,168 181,168 170,151" fill={step >= 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok)" strokeWidth="1.3" />
                {/* Upper-left, Lower-left */}
                <polygon points="145,82 167,82 178,99 167,116 145,116 134,99" fill={step >= 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok)" strokeWidth="1.3" />
                <polygon points="145,117 167,117 178,134 167,151 145,151 134,134" fill={step >= 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok)" strokeWidth="1.3" />
                {/* Upper-right, Lower-right */}
                <polygon points="217,82 239,82 250,99 239,116 217,116 206,99" fill={step >= 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok)" strokeWidth="1.3" />
                <polygon points="217,117 239,117 250,134 239,151 217,151 206,134" fill={step >= 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok)" strokeWidth="1.3" />
                {/* Center Hex */}
                <polygon points="181,99 203,99 214,116 203,133 181,133 170,116" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="192" y="120" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
                  R
                </text>
                <circle cx="230" cy="100" r="7" fill="var(--ok)" />
                <text x="230" y="103" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#fff">
                  D
                </text>
                <text x="318" y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  H3 kRing(1) = 7 hexes
                </text>
                <text x="318" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
                  6 equidistant neighbors
                </text>
                <text x="318" y="140" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
                  Driver D-402 found (2 ms)
                </text>
              </g>
            )}

            {/* Geo Status & Dispatch Lease Boxes */}
            <rect className="gp-lab-anim" x="26" y="190" width="370" height="48" rx="8" fill="var(--bg-subtle)" stroke={geoTone} strokeWidth="1.3" />
            <text x="211" y="210" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={geoTone}>
              Spatial Query: {preset.geoStatus[step]}
            </text>
            <text x="211" y="227" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
              Ephemeral Driver Index in RAM (5s GPS writes, 15s TTL)
            </text>

            <rect
              className="gp-lab-anim"
              x="26"
              y="246"
              width="370"
              height="46"
              rx="8"
              fill={!guardOn && preset.domain === 'geo' && step >= 2 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
              stroke={!guardOn && preset.domain === 'geo' && step >= 2 ? 'var(--danger)' : 'var(--border-strong)'}
            />
            <text
              x="211"
              y="265"
              textAnchor="middle"
              fontSize="9.3"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={!guardOn && preset.domain === 'geo' && step >= 2 ? 'var(--danger)' : 'var(--text)'}
            >
              {!guardOn && preset.domain === 'geo' && step >= 2
                ? 'RACE: Lock OFF → 2 Riders Book Same Driver D-402!'
                : `Dispatch Lease: ${preset.dispatchLockStatus[step]}`}
            </text>
            <text x="211" y="282" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
              {guardOn ? 'Atomic Redis SET NX PX 15000 prevents double-booking' : 'Lease disabled — concurrent match requests collide'}
            </text>

            {/* Right Container: Double-Entry Ledger & Hot-Account Sharding */}
            <rect x="430" y="12" width="398" height="294" rx="10" fill="var(--bg-elevated)" stroke={ledgerTone} strokeWidth="1.6" />
            <rect x="430" y="12" width="398" height="32" rx="10" fill={preset.ledgerMode === 'single-row' && step >= 1 ? 'var(--danger-soft)' : 'var(--teal-soft)'} />
            <text x="629" y="33" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={ledgerTone}>
              PAYMENTS LEDGER · {preset.ledgerMode === 'single-row' ? 'Single Hot Row (K=1)' : 'Sub-Sharded (K=64)'}
            </text>

            {/* Ledger Ingest + Bucket Visualization */}
            <rect className="gp-lab-anim" x="444" y="56" width="370" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="629" y="77" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Incoming Captures: 4,000 TPS · BigInt Minor Units
            </text>
            <text x="629" y="96" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
              {!guardOn && preset.domain === 'ledger' && step >= 2
                ? 'Idempotency OFF → Retry Webhook Posts Duplicate Charge!'
                : 'Journal Invariant: Σ(Debits) − Σ(Credits) = 0 per tx'}
            </text>

            {preset.ledgerMode === 'single-row' ? (
              <g className="gp-lab-anim">
                <rect
                  x="444"
                  y="126"
                  width="370"
                  height="64"
                  rx="8"
                  fill={step >= 1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                  stroke={step >= 1 ? 'var(--danger)' : 'var(--border-strong)'}
                  strokeWidth="1.5"
                />
                <text x="629" y="148" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 1 ? 'var(--danger)' : 'var(--text)'}>
                  Single Row: acct_amazon (Max 250 TPS @ 4 ms lock)
                </text>
                <text x="629" y="166" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
                  Throughput: {preset.ledgerThroughput[step]}
                </text>
                <text x="629" y="182" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill={step >= 1 ? 'var(--danger)' : 'var(--text-muted)'}>
                  Row Lock Queue Wait: {preset.ledgerLockWait[step]}
                </text>
              </g>
            ) : (
              <g className="gp-lab-anim">
                <rect x="444" y="126" width="370" height="64" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
                <text x="629" y="147" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Sub-Accounts: acct_amazon#00 .. #63 (hash(tx_id) % 64)
                </text>
                {/* Small 4 representative sub-buckets */}
                {[0, 1, 2, 3].map((b) => (
                  <g key={b}>
                    <rect x={460 + b * 86} y="156" width="76" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                    <text x={498 + b * 86} y="172" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      #{b === 3 ? '63' : `0${b}`} · 62/s
                    </text>
                  </g>
                ))}
              </g>
            )}

            {/* Ledger Status & Reconciliation Footer */}
            <rect className="gp-lab-anim" x="444" y="202" width="370" height="42" rx="8" fill="var(--bg-subtle)" stroke={ledgerTone} strokeWidth="1.3" />
            <text x="629" y="220" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={ledgerTone}>
              Ledger Rate: {preset.ledgerThroughput[step]}
            </text>
            <text x="629" y="235" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
              Lock Wait: {preset.ledgerLockWait[step]} · Async Rollup + T+1 3-Way Recon
            </text>

            <rect
              x="444"
              y="252"
              width="370"
              height="40"
              rx="8"
              fill={
                step < 3
                  ? 'var(--bg-subtle)'
                  : preset.truth === 'slo-met' && guardOn
                  ? 'var(--ok-soft)'
                  : 'var(--danger-soft)'
              }
              stroke={step < 3 ? 'var(--border-strong)' : preset.truth === 'slo-met' && guardOn ? 'var(--ok)' : 'var(--danger)'}
            />
            <text
              x="629"
              y="276"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={
                step < 3
                  ? 'var(--accent)'
                  : preset.truth === 'slo-met' && guardOn
                  ? 'var(--ok)'
                  : 'var(--danger)'
              }
            >
              {step < 3
                ? `Step ${step + 1}/4 — P99: ${effectiveP99}`
                : preset.truth === 'slo-met' && guardOn
                ? `SLO MET ✓ — ${effectiveP99}`
                : `FAULT ✗ — ${effectiveP99}`}
            </text>
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {isVerdict && preset.truth === 'slo-met' && guardOn && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {isVerdict && (preset.truth !== 'slo-met' || !guardOn) && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
                {!guardOn && step >= 2 && preset.truth === 'slo-met' && (
                  <span>
                    {' '}
                    <strong>(Guard OFF):</strong> Disabling the atomic Redis <code>SETNX</code> lease or{' '}
                    <code>Idempotency-Key</code> allows concurrent retries to double-book drivers or double-charge cards.
                  </span>
                )}
              </div>
            </div>

            {isVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.77rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Your prediction differed — inspect Steps 2–3'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Plain-English Lab Glossary */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title">Lab Vocabulary Key (Plain-English Definitions)</div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.4rem 0.9rem',
              fontSize: '0.77rem',
              lineHeight: 1.46,
              color: 'var(--text-secondary)',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <strong>Geohash-6:</strong> Rectangular spatial grid cell (~1.2 km × 0.6 km) encoded as a 6-character
              string; opposite sides of a street can hash to different cells.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>H3 Res-8:</strong> Uber’s Resolution-8 hexagonal cell (~461 m edge, ~0.74 km²) where all 6
              neighboring cells sit at identical center-to-center distance.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>kRing(1):</strong> H3 neighbor query returning 7 cells total (1 center hexagon + 6 surrounding
              ring neighbors) to prevent boundary misses.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>SETNX / NX PX:</strong> Atomic Redis lease command (<code>NX</code> = set only if key does not
              exist yet; <code>PX</code> = auto-expire in milliseconds, e.g., 15,000 ms).
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>BigInt Minor Units:</strong> Storing money as exact 64-bit integer cents (<code>$10.50</code> →{' '}
              <code>1050</code>) instead of floating-point numbers to eliminate rounding drift.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>TPS:</strong> Transactions Per Second—committed payment capture writes per second hitting a ledger
              row or sub-account shard.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>WAL fsync:</strong> Flushing the database Write-Ahead Log to durable disk before acknowledging a
              commit (~2–4 ms serial bottleneck per contended row).
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>T+1 3-Way Recon:</strong> Next-business-day automated audit comparing (1) Internal Ledger, (2) PSP
              Settlement report, and (3) Bank statement.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>SLO:</strong> Service Level Objective—target reliability/speed contract (here, end-to-end match or
              capture latency under <code>100 ms</code>).
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>P99:</strong> 99th Percentile latency—the slowest latency bound experienced by 99% of requests
              (only 1% of requests are slower).
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
