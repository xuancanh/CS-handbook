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

type PresetId = 'noisy-fifo' | 'stale-quota-race' | 'ai-tpm-burst' | 'double-charge-retry';
type ChoiceId = 'a' | 'b' | 'c';
type FairPolicy = 'fifo' | 'drr-cap';
type QuotaSyncMode = 'stale-cache' | 'bounded-lease';
type LlmLimitMode = 'rpm-only' | 'tpm-two-phase';
type MeteringMode = 'raw-append' | 'idempotent-ledger';

interface PredictOption {
  id: ChoiceId;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  question: string;
  options: PredictOption[];
  correctChoice: ChoiceId;
  stepSummaries: [string, string, string, string];
  verdictText: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'noisy-fifo': {
    id: 'noisy-fifo',
    shortLabel: '1. Noisy Neighbor & DRR',
    title: 'Multi-Tenant Gateway: Shared FIFO vs. Deficit Round Robin (DRR) + Concurrency Cap',
    subtitle: 'Cluster capacity = 2,000 RPS; Whale Tenant A blasts 4,500 heavy RPS while Tenant B sends 80 steady RPS',
    question:
      'Whale Tenant A floods a shared L7 Gateway & DB pool with 4,500 RPS of slow queries while Enterprise Tenant B sends 80 RPS. Under a single shared FIFO queue, what happens to Tenant B?',
    options: [
      { id: 'a', label: 'Tenant B stays at 15 ms P99 because its volume is only 4% of cluster capacity' },
      { id: 'b', label: 'Tenant B experiences 1,850 ms P99 and 504 timeouts due to Head-of-Line (HoL) starvation' },
      { id: 'c', label: 'FIFO automatically halves Tenant A’s weight so both tenants converge to 50/50 throughput' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'Whale Tenant A sends 4,500 RPS (2.25× total capacity) into the gateway while Tenant B sends 80 RPS. Commit your Predict → Observe → Explain (POE) choice before advancing.',
      'Topology: Both tenants share a single gateway worker pool. Under FIFO, 98.2% of queued slots belong to Tenant A, burying Tenant B behind thousands of slow jobs.',
      'Simulation: Under FIFO, Tenant B P99 jumps from 15 ms to 1,850 ms (68% 504 timeouts). Switching to Deficit Round Robin (DRR) + per-tenant concurrency caps isolates Tenant A.',
      'Verdict: DRR gives each tenant an O(1) weighted quantum plus a per-tenant in-flight semaphore—capping Tenant A at its quota while holding Tenant B at 18 ms P99.',
    ],
    verdictText:
      'Shared FIFO drops Tenant B goodput to 32% (1,850 ms P99); DRR + per-tenant concurrency caps hold Tenant B at 100% goodput (18 ms P99) while shedding Tenant A’s excess.',
  },
  'stale-quota-race': {
    id: 'stale-quota-race',
    shortLabel: '2. Stale-Quota Wallet Drain',
    title: 'Prepaid Credit Enforcement: 5 s Local Gateway Cache vs. Bounded Lease Allocation',
    subtitle: 'Tenant has $100 prepaid credit left ($0.10/call = 1,000 calls); 50 gateway pods serve a sudden burst',
    question:
      '50 stateless L7 Gateway pods cache a tenant’s $100 balance locally for 5 seconds to avoid DB round-trips. The tenant fires 40,000 parallel requests in 2 seconds. What happens?',
    options: [
      { id: 'a', label: 'Each pod sees $100 locally and approves calls concurrently, overshooting up to ~$4,000!' },
      { id: 'b', label: 'The gateway rejects every request once global spend reaches exactly $100.00' },
      { id: 'c', label: 'Local caching automatically splits $100 evenly into $2.00 per pod without coordination' },
    ],
    correctChoice: 'a',
    stepSummaries: [
      'A tenant with $100 remaining prepaid balance bursts 40,000 requests across 50 edge gateway pods. Predict the financial overshoot under a 5-second local cache.',
      'Topology: Because each pod holds an uncoordinated copy of remaining_usd = $100, all 50 pods pass the check for 5 seconds before async rollups sync back.',
      'Simulation: Stale 5 s caching leaks $3,900 of unbilled compute (40× wallet drain). Bounded micro-leases ($2.00 lease batches via Redis Lua) cap worst-case overshoot tightly.',
      'Verdict: Replace passive TTL balance caches with Bounded Micro-Leases (or synchronous Redis Lua reservation for high-cost calls) so overshoot never exceeds N × lease_unit.',
    ],
    verdictText:
      'Uncoordinated 5 s TTL caching causes a $3,900 prepaid overshoot (3,900% error); Bounded Micro-Leases ($0.50/pod batch) cap worst-case drift at ≤ $25 while staying sub-millisecond locally.',
  },
  'ai-tpm-burst': {
    id: 'ai-tpm-burst',
    shortLabel: '3. AI API RPM vs. TPM',
    title: 'LLM Gateway Quotas: RPM-Only vs. Two-Phase TPM + Context-Window Reservation',
    subtitle: 'Tenant quota = 60 RPM / 120k TPM / 32k context window; tenant sends 20 RPM with 100k-token prompts',
    question:
      'An AI API tenant sends only 20 Requests per Minute (well below 60 RPM), but each prompt carries 100,000 tokens + max_tokens = 4,000. Under an RPM-only limiter, what fails?',
    options: [
      { id: 'a', label: 'Nothing fails because 20 RPM is one-third of the 60 RPM rate limit' },
      { id: 'b', label: '2.08M tokens/min hit GPU inference (17× TPM quota), exhausting KV-cache memory!' },
      { id: 'c', label: 'The L7 gateway automatically truncates prompts to 4,000 tokens without an error' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'Traditional SaaS APIs rate-limit Requests per Minute (RPM). LLM gateways face 1,000× token-cost skew per request. Lock in your prediction before inspecting the GPU cluster.',
      'Topology: 20 RPM × 104k reserved tokens = 2.08M TPM—more than 17× the tenant’s 120k TPM entitlement and 3.25× the 32k context-window ceiling.',
      'Simulation: RPM-only lets all 20 prompts through, exhausting GPU KV-cache VRAM (P99 TTFT > 9.4 s). Two-Phase TPM checks context <= 32k, reserves prompt + max_tokens pre-flight, and refunds unused completion tokens post-SSE.',
      'Verdict: AI gateways must enforce Context-Window bounds upfront and run Two-Phase Token Reservation (pre-flight debit + SSE stream completion refund) against Redis TPM buckets.',
    ],
    verdictText:
      'RPM-only lets 2.08M TPM saturate GPU KV-cache (9.4 s TTFT); Two-Phase TPM + context guard blocks oversized prompts at ingress and holds GPU KV-cache at 42% (0.35 s TTFT).',
  },
  'double-charge-retry': {
    id: 'double-charge-retry',
    shortLabel: '4. Metering Double-Charge',
    title: 'Usage Metering Pipeline: Kafka Rebalance & Double-Entry Ledger Invariant',
    subtitle: '10,000 metered API events arrive; a consumer rebalance occurs mid-batch before offset commit',
    question:
      'A metering worker aggregates 10,000 usage events, writes +$500 to the customer invoice table, and crashes before committing its Kafka offset. Without an idempotency key, what happens on replay?',
    options: [
      { id: 'a', label: 'Kafka skips the uncommitted batch automatically because the consumer already read it once' },
      { id: 'b', label: 'The restarted worker replays the batch and bills the customer $1,000 (2× double-charge)' },
      { id: 'c', label: 'The double-entry ledger rejects the second batch even without event_id deduplication' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'At-least-once event delivery in Kafka/Flink guarantees duplicates whenever a worker crashes between DB sink write and offset commit. Predict the billing outcome.',
      'Topology: Uncommitted Kafka offsets replay all 10,000 usage records to the new consumer. Without deterministic event_id deduplication, raw SQL += increments apply twice.',
      'Simulation: Raw append billing inflates the invoice from $500 to $1,000 (100% overcharge). Enforcing deterministic idempotency_key + double-entry ledger postings keeps the balance at $500.00.',
      'Verdict: Deduplicate usage events on (tenant_id, idempotency_key) inside ClickHouse/Postgres AND emit balanced double-entry postings (ΣDebits = ΣCredits) so retries are provably no-ops.',
    ],
    verdictText:
      'Unprotected at-least-once replay double-bills $1,000 for $500 of usage; unique idempotency_key dedup + immutable double-entry ledger postings keep invoice totals exact at $500.00.',
  },
};

const STEP_LABELS = [
  '0. Predict (POE)',
  '1. System Topology',
  '2. Observe Simulation',
  '3. Explain & Guardrail',
] as const;

export function MultiTenantGatewayMeteringLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('noisy-fifo');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<ChoiceId | null>(null);

  const [fairPolicy, setFairPolicy] = useState<FairPolicy>('fifo');
  const [quotaMode, setQuotaMode] = useState<QuotaSyncMode>('stale-cache');
  const [llmMode, setLlmMode] = useState<LlmLimitMode>('rpm-only');
  const [meteringMode, setMeteringMode] = useState<MeteringMode>('raw-append');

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
        '.mt-lab-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    {
      scope: containerRef,
      dependencies: [step, presetId, fairPolicy, quotaMode, llmMode, meteringMode, reducedMotion],
    }
  );

  const showTopology = step >= 1;
  const showObservation = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctChoice;

  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  const toneColor = (tone: 'danger' | 'warn' | 'ok') =>
    tone === 'danger' ? 'var(--danger)' : tone === 'warn' ? 'var(--warn)' : 'var(--ok)';

  const toneSoft = (tone: 'danger' | 'warn' | 'ok') =>
    tone === 'danger' ? 'var(--danger-soft)' : tone === 'warn' ? 'var(--warn-soft)' : 'var(--ok-soft)';

  const fairMetrics =
    fairPolicy === 'fifo'
      ? {
          label: 'Shared FIFO Queue (No Isolation)',
          tenantAGoodput: '1,935 RPS (43%)',
          tenantBGoodput: '26 RPS (32% · 504s)',
          tenantBP99: '1,850 ms',
          poolSat: '100% Saturated',
          tone: 'danger' as const,
        }
      : {
          label: 'DRR + Per-Tenant Cap + Shard Split',
          tenantAGoodput: '1,200 RPS (Capped @ Quota)',
          tenantBGoodput: '80 RPS (100% Clean)',
          tenantBP99: '18 ms',
          poolSat: '64% Healthy Headroom',
          tone: 'ok' as const,
        };

  const quotaMetrics =
    quotaMode === 'stale-cache'
      ? {
          label: '5 s Passive Local Cache',
          billedSpend: '$4,000.00',
          overshoot: '+$3,900.00 (Unpaid Drain)',
          p99Overhead: '0.2 ms',
          tone: 'danger' as const,
        }
      : {
          label: 'Bounded Micro-Lease ($0.50/pod)',
          billedSpend: '$121.50',
          overshoot: '≤ $25.00 (Bounded Cap)',
          p99Overhead: '0.4 ms (Amortized)',
          tone: 'ok' as const,
        };

  const llmMetrics =
    llmMode === 'rpm-only'
      ? {
          label: 'RPM-Only Limiter (60 RPM)',
          admittedTpm: '2,080,000 TPM (17.3×)',
          kvCacheUtil: '100% OOM / Evictions',
          ttftP99: '9,400 ms',
          tone: 'danger' as const,
        }
      : {
          label: 'Two-Phase TPM + Context Guard',
          admittedTpm: '116,000 TPM (≤ 120k)',
          kvCacheUtil: '42% Stable VRAM',
          ttftP99: '350 ms',
          tone: 'ok' as const,
        };

  const meterMetrics =
    meteringMode === 'raw-append'
      ? {
          label: 'Raw Unkeyed Replay',
          eventsWritten: '20,000 (2× Replay)',
          invoiceTotal: '$1,000.00 (2× Overcharge)',
          ledgerInvariant: 'Broken (No Dedup)',
          tone: 'danger' as const,
        }
      : {
          label: 'Idempotent Dedup + Double-Entry',
          eventsWritten: '10,000 (Exact Dedup)',
          invoiceTotal: '$500.00 (Exact Match)',
          ledgerInvariant: 'ΣDebits = ΣCredits ✓',
          tone: 'ok' as const,
        };

  return (
    <CustomLab
      title="Multi-Tenant Gateway Fairness, AI TPM Quotas & Metering Ledger Lab"
      badge="Interactive Lab · POE"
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
              setFairPolicy('fifo');
              setQuotaMode('stale-cache');
              setLlmMode('rpm-only');
              setMeteringMode('raw-append');
            }}
            title="Reset lab to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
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

        {/* Scenario Header & Controls */}
        <div className="panel-box mt-lab-anim" style={{ padding: '0.7rem 0.9rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.65rem',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--text)' }}>{preset.title}</div>
              <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: 2 }}>
                {preset.subtitle}
              </div>
            </div>

            {presetId === 'noisy-fifo' && (
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${fairPolicy === 'fifo' ? 'active' : ''}`}
                  onClick={() => setFairPolicy('fifo')}
                >
                  Shared FIFO
                </button>
                <button
                  type="button"
                  className={`step-pill ${fairPolicy === 'drr-cap' ? 'active' : ''}`}
                  onClick={() => setFairPolicy('drr-cap')}
                >
                  DRR + Per-Tenant Cap
                </button>
              </div>
            )}

            {presetId === 'stale-quota-race' && (
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${quotaMode === 'stale-cache' ? 'active' : ''}`}
                  onClick={() => setQuotaMode('stale-cache')}
                >
                  5 s Local Cache
                </button>
                <button
                  type="button"
                  className={`step-pill ${quotaMode === 'bounded-lease' ? 'active' : ''}`}
                  onClick={() => setQuotaMode('bounded-lease')}
                >
                  Bounded Micro-Lease
                </button>
              </div>
            )}

            {presetId === 'ai-tpm-burst' && (
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${llmMode === 'rpm-only' ? 'active' : ''}`}
                  onClick={() => setLlmMode('rpm-only')}
                >
                  RPM-Only Limit
                </button>
                <button
                  type="button"
                  className={`step-pill ${llmMode === 'tpm-two-phase' ? 'active' : ''}`}
                  onClick={() => setLlmMode('tpm-two-phase')}
                >
                  Two-Phase TPM + Guard
                </button>
              </div>
            )}

            {presetId === 'double-charge-retry' && (
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${meteringMode === 'raw-append' ? 'active' : ''}`}
                  onClick={() => setMeteringMode('raw-append')}
                >
                  Raw Append Replay
                </button>
                <button
                  type="button"
                  className={`step-pill ${meteringMode === 'idempotent-ledger' ? 'active' : ''}`}
                  onClick={() => setMeteringMode('idempotent-ledger')}
                >
                  Idempotency + Ledger
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Step 0 Prediction Card */}
        {step === 0 && (
          <div className="panel-box mt-lab-anim" style={{ borderColor: 'var(--accent-border)' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 700,
                fontSize: '0.86rem',
                color: 'var(--accent)',
                marginBottom: '0.45rem',
              }}
            >
              <HelpCircle size={15} />
              <span>Step 0 · Predict Before Observing</span>
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.55rem', color: 'var(--text)' }}>
              {preset.question}
            </div>
            <div className="lab-grid-3">
              {preset.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`check-option ${prediction === opt.id ? 'active' : ''}`}
                  style={{
                    borderColor: prediction === opt.id ? 'var(--accent)' : 'var(--border-strong)',
                    background: prediction === opt.id ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  }}
                  onClick={() => setPrediction(opt.id)}
                >
                  <span className="check-opt-badge mono" style={{ marginRight: '0.45rem' }}>
                    {opt.id.toUpperCase()}
                  </span>
                  <span style={{ fontSize: '0.81rem' }}>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Simulation SVG Diagram */}
        <div className="panel-box mt-lab-anim" style={{ padding: '0.65rem' }}>
          {presetId === 'noisy-fifo' && (
            <svg
              viewBox="0 0 840 256"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Multi-tenant L7 gateway queueing comparing shared FIFO against Deficit Round Robin"
            >
              <defs>
                <marker id="mt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              <rect x="14" y="12" width="466" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                L7 Gateway Scheduler (Cluster Cap: 2,000 RPS)
              </text>

              <rect x="28" y="54" width="142" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
              <text x="99" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                Whale Tenant A
              </text>
              <text x="99" y="94" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
                4,500 slow RPS
              </text>

              <rect x="28" y="138" width="142" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
              <text x="99" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                Enterprise Tenant B
              </text>
              <text x="99" y="178" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
                80 fast RPS (SLO 50ms)
              </text>

              <line x1="170" y1="83" x2="210" y2="115" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#mt-arr)" />
              <line x1="170" y1="167" x2="210" y2="135" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#mt-arr)" />

              <rect x="216" y="76" width="130" height="96" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
              <text x="281" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showTopology ? (fairPolicy === 'fifo' ? 'Single FIFO' : 'DRR Queues') : 'Gateway Gate'}
              </text>
              <text x="281" y="122" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
                {fairPolicy === 'fifo' ? '98% Tenant A slots' : 'Quantum wA:wB + Cap'}
              </text>
              <text x="281" y="142" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(fairMetrics.tone) : 'var(--text-muted)'}>
                {showObservation ? fairMetrics.poolSat : 'Step 2 simulates'}
              </text>

              <line x1="346" y1="124" x2="372" y2="124" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mt-arr)" />

              <rect x="378" y="84" width="88" height="80" rx="8" fill={showObservation ? toneSoft(fairMetrics.tone) : 'var(--bg-elevated)'} stroke={showObservation ? toneColor(fairMetrics.tone) : 'var(--border-strong)'} strokeWidth="1.5" />
              <text x="422" y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                DB Pool
              </text>
              <text x="422" y="132" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
                200 conns
              </text>
              <text x="422" y="150" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(fairMetrics.tone) : 'var(--text-muted)'}>
                {showObservation ? (fairPolicy === 'fifo' ? 'Starved' : 'Isolated') : '?'}
              </text>

              <text x="247" y="226" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                Active Policy: {fairMetrics.label}
              </text>

              {/* Right Telemetry Panel */}
              <rect x="494" y="12" width="332" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="512" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Observed Tenant Telemetry
              </text>

              <rect x="512" y="50" width="296" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="68" fontSize="8.0" fill="var(--text-muted)">Tenant B (Victim) Goodput</text>
              <text x="526" y="84" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(fairMetrics.tone) : 'var(--text)'}>
                {showObservation ? fairMetrics.tenantBGoodput : '? RPS'}
              </text>

              <rect x="512" y="102" width="296" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="120" fontSize="8.0" fill="var(--text-muted)">Tenant B P99 Latency (SLO ≤ 50 ms)</text>
              <text x="526" y="136" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(fairMetrics.tone) : 'var(--text)'}>
                {showObservation ? fairMetrics.tenantBP99 : '? ms'}
              </text>

              <rect x="512" y="154" width="296" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="172" fontSize="8.0" fill="var(--text-muted)">Whale Tenant A Effective Rate</text>
              <text x="526" y="188" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showObservation ? fairMetrics.tenantAGoodput : '? RPS'}
              </text>

              <text x="660" y="226" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                Per-tenant DRR + semaphore stops HoL pool starvation
              </text>
            </svg>
          )}

          {presetId === 'stale-quota-race' && (
            <svg
              viewBox="0 0 840 256"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Prepaid credit race window across 50 gateway pods comparing passive cache and bounded micro-leases"
            >
              <rect x="14" y="12" width="466" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                50 Edge Gateway Pods vs. $100.00 Prepaid Credit Grant
              </text>

              {[0, 1, 2, 3].map((idx) => {
                const x = 30 + idx * 110;
                return (
                  <g key={idx}>
                    <rect x={x} y="56" width="96" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
                    <text x={x + 48} y="76" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      GW Pod #{idx + 1}
                    </text>
                    <text x={x + 48} y="96" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                      {quotaMode === 'stale-cache' ? 'Sees $100.00' : 'Lease: $0.50'}
                    </text>
                    <text x={x + 48} y="114" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(quotaMetrics.tone) : 'var(--text-muted)'}>
                      {showObservation ? (quotaMode === 'stale-cache' ? '+$80/pod!' : 'Refill Lua') : 'Bursting'}
                    </text>
                  </g>
                );
              })}

              <rect x="108" y="154" width="276" height="52" rx="8" fill={showObservation ? toneSoft(quotaMetrics.tone) : 'var(--bg-elevated)'} stroke={showObservation ? toneColor(quotaMetrics.tone) : 'var(--border-strong)'} strokeWidth="1.5" />
              <text x="246" y="176" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Central Credit Ledger ($100.00 Initial)
              </text>
              <text x="246" y="194" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
                {quotaMode === 'stale-cache' ? 'Async rollup arrives 5 s too late' : 'Atomic Redis DECRBY lease grant'}
              </text>

              <text x="247" y="228" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                Active Sync: {quotaMetrics.label}
              </text>

              <rect x="494" y="12" width="332" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="512" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Credit Enforcement Outcome
              </text>

              <rect x="512" y="54" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="72" fontSize="8.0" fill="var(--text-muted)">Total Consumed During 2 s Burst</text>
              <text x="526" y="89" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(quotaMetrics.tone) : 'var(--text)'}>
                {showObservation ? quotaMetrics.billedSpend : '$ ?'}
              </text>

              <rect x="512" y="108" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="126" fontSize="8.0" fill="var(--text-muted)">Unbacked Credit Overshoot</text>
              <text x="526" y="143" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(quotaMetrics.tone) : 'var(--text)'}>
                {showObservation ? quotaMetrics.overshoot : '$ ?'}
              </text>

              <rect x="512" y="162" width="296" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="180" fontSize="8.0" fill="var(--text-muted)">Gateway Latency Overhead</text>
              <text x="526" y="196" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showObservation ? quotaMetrics.p99Overhead : '? ms'}
              </text>

              <text x="660" y="228" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                Worst-case drift = pods × lease_unit (bounded!)
              </text>
            </svg>
          )}

          {presetId === 'ai-tpm-burst' && (
            <svg
              viewBox="0 0 840 256"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="LLM API Token-per-Minute two-phase reservation and context window guard"
            >
              <rect x="14" y="12" width="466" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                LLM Gateway: 20 RPM × 104k Tokens (Quota: 120k TPM, 32k Ctx)
              </text>

              <rect x="28" y="56" width="132" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
              <text x="94" y="78" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Client Prompt
              </text>
              <text x="94" y="96" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
                100k in + 4k max
              </text>
              <text x="94" y="112" textAnchor="middle" fontSize="7.5" fill="var(--warn)">
                20 reqs/min
              </text>

              <rect x="186" y="56" width="144" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
              <text x="258" y="76" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                {llmMode === 'rpm-only' ? '1. RPM Counter' : '1. Pre-Flight TPM'}
              </text>
              <text x="258" y="95" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
                {llmMode === 'rpm-only' ? '20 <= 60 RPM -> PASS' : 'Check ctx<=32k + reserve'}
              </text>
              <text x="258" y="112" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(llmMetrics.tone) : 'var(--text-muted)'}>
                {showObservation ? (llmMode === 'rpm-only' ? 'Ignores 104k tok!' : '400 / 429 Guard') : 'Pending'}
              </text>

              <rect x="354" y="56" width="112" height="68" rx="8" fill={showObservation ? toneSoft(llmMetrics.tone) : 'var(--bg-elevated)'} stroke={showObservation ? toneColor(llmMetrics.tone) : 'var(--border-strong)'} strokeWidth="1.5" />
              <text x="410" y="78" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                GPU KV-Cache
              </text>
              <text x="410" y="97" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                {showObservation ? llmMetrics.kvCacheUtil : 'H100 Pool'}
              </text>
              <text x="410" y="113" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
                SSE stream out
              </text>

              <rect x="28" y="148" width="438" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="247" y="170" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                Phase 2 SSE Reconciliation: refund = max_tokens − actual_completion_tokens
              </text>
              <text x="247" y="190" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
                {llmMode === 'rpm-only'
                  ? 'Bypassed: no pre-flight token reservation exists'
                  : 'Credits unused output capacity back to tenant TPM bucket immediately'}
              </text>

              <text x="247" y="228" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                Active Limiter: {llmMetrics.label}
              </text>

              <rect x="494" y="12" width="332" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="512" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                GPU Inference &amp; Quota Impact
              </text>

              <rect x="512" y="54" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="72" fontSize="8.0" fill="var(--text-muted)">Admitted Token Rate (Quota: 120k TPM)</text>
              <text x="526" y="89" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(llmMetrics.tone) : 'var(--text)'}>
                {showObservation ? llmMetrics.admittedTpm : '? TPM'}
              </text>

              <rect x="512" y="108" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="126" fontSize="8.0" fill="var(--text-muted)">GPU KV-Cache Memory Pressure</text>
              <text x="526" y="143" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(llmMetrics.tone) : 'var(--text)'}>
                {showObservation ? llmMetrics.kvCacheUtil : '? %'}
              </text>

              <rect x="512" y="162" width="296" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="180" fontSize="8.0" fill="var(--text-muted)">P99 Time-To-First-Token (TTFT)</text>
              <text x="526" y="196" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(llmMetrics.tone) : 'var(--text)'}>
                {showObservation ? llmMetrics.ttftP99 : '? ms'}
              </text>

              <text x="660" y="228" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                Two-phase TPM handles 1,000× token-cost skew
              </text>
            </svg>
          )}

          {presetId === 'double-charge-retry' && (
            <svg
              viewBox="0 0 840 256"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Usage metering pipeline comparing raw replay against idempotent double-entry billing"
            >
              <rect x="14" y="12" width="466" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Streaming Usage Metering: Kafka Rebalance Mid-Batch
              </text>

              <rect x="28" y="60" width="124" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
              <text x="90" y="84" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Kafka Log
              </text>
              <text x="90" y="102" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                10k events ($500)
              </text>
              <text x="90" y="118" textAnchor="middle" fontSize="7.4" fill="var(--warn)">
                Offset uncommitted
              </text>

              <rect x="180" y="60" width="142" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
              <text x="251" y="84" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                Rollup Worker
              </text>
              <text x="251" y="102" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
                {meteringMode === 'raw-append' ? 'No dedup check' : 'UNIQUE(idemp_key)'}
              </text>
              <text x="251" y="118" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
                Crash -&gt; Replays batch
              </text>

              <rect x="348" y="60" width="118" height="72" rx="8" fill={showObservation ? toneSoft(meterMetrics.tone) : 'var(--bg-elevated)'} stroke={showObservation ? toneColor(meterMetrics.tone) : 'var(--border-strong)'} strokeWidth="1.5" />
              <text x="407" y="84" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Credit Ledger
              </text>
              <text x="407" y="102" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
                {showObservation ? meterMetrics.invoiceTotal : 'Invoice Sink'}
              </text>
              <text x="407" y="118" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(meterMetrics.tone) : 'var(--text-muted)'}>
                {showObservation ? (meteringMode === 'raw-append' ? 'OVERCHARGED' : 'EXACT ONCE') : '?'}
              </text>

              <rect x="28" y="152" width="438" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="247" y="174" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                ClickHouse ReplacingMergeTree + UNIQUE(tenant_id, idempotency_key)
              </text>
              <text x="247" y="192" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
                Raw immutable events stay in S3/Iceberg for deterministic invoice re-rating
              </text>

              <text x="247" y="228" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                Active Mode: {meterMetrics.label}
              </text>

              <rect x="494" y="12" width="332" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="512" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Billing Integrity Audit
              </text>

              <rect x="512" y="54" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="72" fontSize="8.0" fill="var(--text-muted)">Metered Events Applied</text>
              <text x="526" y="89" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(meterMetrics.tone) : 'var(--text)'}>
                {showObservation ? meterMetrics.eventsWritten : '? events'}
              </text>

              <rect x="512" y="108" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="126" fontSize="8.0" fill="var(--text-muted)">Customer Invoice Amount (True = $500)</text>
              <text x="526" y="143" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(meterMetrics.tone) : 'var(--text)'}>
                {showObservation ? meterMetrics.invoiceTotal : '$ ?'}
              </text>

              <rect x="512" y="162" width="296" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="180" fontSize="8.0" fill="var(--text-muted)">Ledger Invariant Check</text>
              <text x="526" y="196" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(meterMetrics.tone) : 'var(--text)'}>
                {showObservation ? meterMetrics.ledgerInvariant : 'Pending'}
              </text>

              <text x="660" y="228" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                At-least-once stream + idempotent sink = exact billing
              </text>
            </svg>
          )}
        </div>

        {/* Plain-English Lab Glossary Strip */}
        <div className="panel-box" style={{ padding: '0.5rem 0.78rem', borderColor: 'var(--border)' }}>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
            <strong>Lab Key:</strong> <strong>FIFO</strong> = First-In, First-Out shared queue;{' '}
            <strong>DRR</strong> = Deficit Round Robin (O(1) weighted per-tenant queue);{' '}
            <strong>HoL</strong> = Head-of-Line Blocking; <strong>SLO</strong> = Service Level Objective;{' '}
            <strong>P99</strong> = 99th-percentile latency; <strong>Goodput</strong> = healthy non-error requests/sec;{' '}
            <strong>Lua</strong> = atomic embedded Redis script; <strong>RPM / TPM</strong> = Requests / Tokens Per Minute;{' '}
            <strong>KV-cache</strong> = GPU Key/Value attention tensor cache; <strong>VRAM</strong> = GPU video RAM;{' '}
            <strong>TTFT</strong> = Time-To-First-Token; <strong>SSE</strong> = Server-Sent Events stream;{' '}
            <strong>ReplacingMergeTree</strong> = ClickHouse deduplicating table engine;{' '}
            <strong>Iceberg</strong> = open S3/Parquet raw-event table format;{' '}
            <strong>ΣDebits = ΣCredits</strong> = double-entry ledger balance conservation law.
          </div>
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner mt-lab-anim ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict ? (
              prediction === null || predictionMatched ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div style={{ fontSize: '0.84rem' }}>
              <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              {showVerdict && (
                <div style={{ marginTop: '0.35rem', fontWeight: 600 }}>
                  {prediction !== null &&
                    (predictionMatched
                      ? `Prediction Confirmed (${prediction.toUpperCase()}) — `
                      : `Prediction Revised (${prediction.toUpperCase()} → ${preset.correctChoice.toUpperCase()}) — `)}
                  {preset.verdictText}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
