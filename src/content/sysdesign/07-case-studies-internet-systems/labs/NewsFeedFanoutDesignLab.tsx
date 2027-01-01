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
  | 'normal-push'
  | 'celebrity-push-storm'
  | 'pure-pull-cliff'
  | 'hybrid-sota';

type PredictionChoice = 'slo-met' | 'write-lag' | 'read-cliff';

interface FeedPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  predictPrompt: string;
  truth: PredictionChoice;
  authorLabel: string;
  authorSub: string;
  fanoutMode: 'push' | 'pull' | 'hybrid';
  writeOps: [string, string, string, string];
  queueLag: [string, string, string, string];
  readPathCost: [string, string, string, string];
  p99Latency: [string, string, string, string];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, FeedPreset> = {
  'normal-push': {
    id: 'normal-push',
    shortLabel: '1. Normal Push (F=400)',
    title: 'Fan-Out-on-Write (Push) for Average Authors (400 Followers)',
    subtitle: '5,000 posts/sec fleet-wide; average author has 400 followers; 200,000 home timeline reads/sec',
    predictPrompt:
      'An author with 400 followers publishes a post under Fan-out-on-Write while readers query 200k RPS. What is the dominant outcome?',
    truth: 'slo-met',
    authorLabel: 'Normal Author (F = 400)',
    authorSub: '5,000 writes/s fleet',
    fanoutMode: 'push',
    writeOps: ['2.0M ZADD/s (baseline)', '400 ZADD jobs enqueued', '400 Redis ZSETs updated', '2.0M ZADD/s (healthy)'],
    queueLag: ['< 50 ms', '12 ms queue depth', '35 ms propagated', '< 50 ms lag ✓'],
    readPathCost: ['1 ZREVRANGE + MGET', '1 Redis ZSET read', 'Batched MGET (50 posts)', 'O(1) timeline read ✓'],
    p99Latency: ['14 ms', '14 ms', '15 ms', '14 ms (< 30 ms SLO)'],
    stepSummaries: [
      'Steady state: 5,000 writes/s × 400 followers = 2M Redis ZADD/s across 64 shards (~31k writes/shard/s). Commit your prediction above before publishing.',
      't = 0 ms Post Created: Post service writes canonical row to Post DB, pushes Post ID to Kafka, and returns 201 Created to the author immediately.',
      't = 35 ms Async Push: Fan-out workers read the 400-follower list and pipeline 400 ZADD commands into follower Home Timeline Sorted Sets (ZSETs, capped at 800 IDs).',
      'SLO Met (14 ms P99): Home timeline readers issue a single ZREVRANGE + MGET batch against Redis—zero database joins on the read hot path.',
    ],
    verdictDetail:
      'For typical users (F ≤ 100k), Fan-out-on-Write keeps 200k RPS timeline reads at O(1) Redis lookups with bounded write amplification.',
  },
  'celebrity-push-storm': {
    id: 'celebrity-push-storm',
    shortLabel: '2. Celebrity Push Storm',
    title: 'Pure Fan-Out-on-Write When a 50M-Follower Celebrity Posts',
    subtitle: 'Single celebrity with F = 50,000,000 followers posts while Redis cluster write ceiling is 500k ZADD/s',
    predictPrompt:
      'A celebrity with 50 million followers publishes one post under pure Fan-out-on-Write (cluster write cap 500k/s). What breaks first?',
    truth: 'write-lag',
    authorLabel: 'Celebrity (F = 50,000,000)',
    authorSub: '1 post → 50M fan-out',
    fanoutMode: 'push',
    writeOps: ['2.0M ZADD/s (normal)', '50,000,000 ZADD burst!', '500k/s saturated (100×)', 'Queue backed up 100 s!'],
    queueLag: ['40 ms', '50M messages queued', '62 s backlog growing', '> 95 s stale feeds ✗'],
    readPathCost: ['1 ZREVRANGE + MGET', 'Missing celebrity post', 'Stale ZSETs + hot shard', 'Out-of-order replies ✗'],
    p99Latency: ['14 ms', '18 ms (writes queuing)', '48 ms (Redis CPU 99%)', '95 s delivery lag ✗'],
    stepSummaries: [
      'Steady state: Redis timeline tier runs comfortably at 500k ZADD/s headroom. Commit your prediction above before the 50M-follower celebrity posts.',
      't = 0 s Celebrity Post: 1 post triggers a 50,000,000-entry fan-out job. Fan-out workers begin blasting every Redis timeline shard simultaneously.',
      't = 45 s Queue Saturation: At 500k ZADD/s max throughput, draining 50M entries takes 100 seconds—starving normal users behind the celebrity backlog.',
      'Write Queue Lag (> 60 s): Followers see replies to the celebrity post before the post itself arrives in their feed—classic social causality inversion.',
    ],
    verdictDetail:
      'Pure Push suffers O(F) write amplification: one mega-celebrity creates a 50M-write thundering herd that stalls the entire fan-out queue.',
  },
  'pure-pull-cliff': {
    id: 'pure-pull-cliff',
    shortLabel: '3. Pure Pull (K=800)',
    title: 'Pure Fan-Out-on-Read (Pull) at 200,000 Home Timeline RPS',
    subtitle: 'Zero fan-out writes on publish; every reader follows K = 800 accounts and merges their outboxes live',
    predictPrompt:
      'With zero write fan-out, every 200k RPS home-timeline read must fetch and K-way merge 800 followee outboxes live. What happens to read P99?',
    truth: 'read-cliff',
    authorLabel: 'Any Author (0 Push)',
    authorSub: '1 Outbox write/post',
    fanoutMode: 'pull',
    writeOps: ['5,000 writes/s only', '1 Outbox ZADD', 'Zero follower writes', '5k writes/s (idle) ✓'],
    queueLag: ['0 ms (no fan-out)', '0 ms', '0 ms', '0 ms write lag'],
    readPathCost: ['200k × 800 = 160M/s!', '800-way scatter read', 'Straggler shard tail', '160M ops/s cliff ✗'],
    p99Latency: ['22 ms (low traffic)', '165 ms (scatter)', '340 ms (heap merge)', '460 ms P99 cliff ✗'],
    stepSummaries: [
      'Steady state: Write path is trivial (5,000 Outbox ZADDs/s total). Commit your prediction above before 200,000 RPS readers open their home timelines.',
      't = 0 ms Scatter-Gather Read: Each reader fetches 800 followee Outbox lists across dozens of shards—amplifying 200k RPS into 160 million lookups/sec.',
      't = 180 ms Tail Amplification: Even if 99% of shards reply in 4 ms, waiting for the slowest of 800 fan-out shards guarantees a straggler hit (1 - 0.99^800 > 99.9%).',
      'Read Tail Cliff (> 300 ms): K-way merge CPU + straggler RPCs blow past the 30 ms SLO and degrade into timeouts under peak load.',
    ],
    verdictDetail:
      'Pure Pull eliminates write amplification but shifts O(K) scatter-gather amplification onto the 40× hotter read path (200k RPS vs 5k writes/s).',
  },
  'hybrid-sota': {
    id: 'hybrid-sota',
    shortLabel: '4. Hybrid (SOTA)',
    title: 'Hybrid Fan-Out (Threshold F > 100k) + L1 Hydration Cache',
    subtitle: 'Push normal authors (F ≤ 100k) to ZSETs; Pull followed celebrities (≤ 3 VIPs/user) + Redis MGET hydration',
    predictPrompt:
      'With Push for F ≤ 100k, Pull for celebrities (F > 100k), and parallel Redis MGET hydration, how do write lag and read P99 behave?',
    truth: 'slo-met',
    authorLabel: 'Hybrid Router (F > 100k)',
    authorSub: 'Push normal · Pull VIP',
    fanoutMode: 'hybrid',
    writeOps: ['2.0M ZADD/s steady', 'VIP → 1 Outbox write', 'Normal → bounded push', 'Max push ≤ 100k ✓'],
    queueLag: ['< 40 ms', 'VIP live in 2 ms', 'Normal drained in 30 ms', '< 40 ms lag ✓'],
    readPathCost: ['1 ZSET + ≤3 VIP pulls', 'Parallel Redis pipeline', 'MGET hydrated posts', 'O(1) + O(VIP) merge ✓'],
    p99Latency: ['18 ms', '19 ms', '22 ms', '24 ms (< 30 ms SLO)'],
    stepSummaries: [
      'Steady state: Follower count check splits traffic at F > 100,000. Commit your prediction above before running concurrent normal + celebrity traffic.',
      't = 0 ms Adaptive Route: Celebrity post writes 1 entry to their VIP Outbox Cache; normal author posts enqueue bounded ≤ 100k ZADD jobs.',
      't = 12 ms Hybrid Merge + Hydration: Reader pipelines 1 Home ZSET read + ≤ 3 followed VIP Outboxes, merges top-50 cursor IDs, and batch-hydrates via MGET.',
      'SLO Met (24 ms P99): Write amplification is hard-capped at 100k per post while read scatter stays ≤ 4 Redis keys—satisfying both latency and freshness.',
    ],
    verdictDetail:
      'Hybrid fan-out bounds per-post write cost at the threshold F_max while bounding per-read scatter to a handful of followed celebrity outboxes.',
  },
};

const STEP_LABELS = [
  '1. Steady State & Predict',
  '2. Trigger Publish / Read',
  '3. Fan-Out & Merge',
  '4. Latency & Verdict',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'slo-met', label: 'SLO Met (< 30 ms)' },
  { id: 'write-lag', label: 'Write Queue Lag (> 60 s)' },
  { id: 'read-cliff', label: 'Read Tail Cliff (> 300 ms)' },
];

export function NewsFeedFanoutDesignLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('normal-push');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [hydrationCacheOn, setHydrationCacheOn] = useState<boolean>(true);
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
        '.nf-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, hydrationCacheOn, reducedMotion] }
  );

  const isVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const bannerClass = !isVerdict
    ? ''
    : preset.truth === 'slo-met'
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  const effectiveP99 =
    !hydrationCacheOn && preset.truth === 'slo-met' && step >= 2
      ? '88 ms (DB Hydration Miss!)'
      : preset.p99Latency[step];

  const stageTone =
    step === 0
      ? 'var(--accent)'
      : preset.truth === 'slo-met'
      ? hydrationCacheOn
        ? 'var(--ok)'
        : 'var(--warn)'
      : 'var(--danger)';

  const writeTone =
    step === 0
      ? 'var(--accent)'
      : preset.truth === 'write-lag'
      ? 'var(--danger)'
      : 'var(--ok)';

  const readTone =
    step === 0
      ? 'var(--accent)'
      : preset.truth === 'read-cliff'
      ? 'var(--danger)'
      : !hydrationCacheOn && step >= 2
      ? 'var(--warn)'
      : 'var(--ok)';

  return (
    <CustomLab
      title="Social News Feed Simulator: Push vs. Pull vs. Celebrity Hybrid"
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
              setHydrationCacheOn(true);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Hydration Cache Toggle */}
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
            className={`step-btn ${hydrationCacheOn ? 'active' : ''}`}
            onClick={() => setHydrationCacheOn((v) => !v)}
            title="Toggle Redis Post Hydration Cache (MGET post:{id}) vs direct Post DB read"
          >
            {hydrationCacheOn ? 'Hydration Cache (MGET): ON' : 'Hydration Cache: OFF (DB Read)'}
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

        {/* Architecture & Fan-Out SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.79rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: stageTone, fontWeight: 700 }}>
              Read P99: {effectiveP99}
            </span>
          </div>

          <svg
            viewBox="0 0 840 310"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`News feed fan-out simulation for ${preset.title}`}
          >
            <defs>
              <marker id="nf-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="nf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="nf-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="nf-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
            </defs>

            {/* Outer Container: Write Path (Left) */}
            <rect x="12" y="12" width="398" height="286" rx="10" fill="var(--bg-elevated)" stroke={writeTone} strokeWidth="1.6" />
            <rect x="12" y="12" width="398" height="32" rx="10" fill={preset.truth === 'write-lag' && step >= 1 ? 'var(--danger-soft)' : 'var(--accent-soft)'} />
            <text x="211" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill={writeTone}>
              WRITE PATH · Publish &amp; Async Fan-Out
            </text>

            {/* Author Box */}
            <rect className="nf-lab-anim" x="26" y="60" width="166" height="62" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x="109" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {preset.authorLabel}
            </text>
            <text x="109" y="102" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              {preset.authorSub}
            </text>

            {/* Post DB + Kafka */}
            <rect className="nf-lab-anim" x="230" y="60" width="166" height="62" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
            <text x="313" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
              Post DB + Event Log
            </text>
            <text x="313" y="102" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
              {step === 0 ? 'Canonical store ready' : '201 OK + PostID emitted'}
            </text>

            <line x1="192" y1="91" x2="224" y2="91" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#nf-arr-acc)" />

            {/* Fan-Out Worker Pool / Bypass */}
            <rect
              className="nf-lab-anim"
              x="26"
              y="150"
              width="370"
              height="68"
              rx="8"
              fill={
                preset.truth === 'write-lag' && step >= 1
                  ? 'var(--danger-soft)'
                  : preset.fanoutMode === 'pull'
                  ? 'var(--bg-subtle)'
                  : 'var(--ok-soft)'
              }
              stroke={writeTone}
              strokeWidth="1.5"
            />
            <text x="211" y="173" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={writeTone}>
              {preset.fanoutMode === 'pull'
                ? 'Outbox Writer Only (No Follower Fan-Out)'
                : preset.fanoutMode === 'hybrid'
                ? 'Router: F ≤ 100k → Push Workers | F > 100k → VIP Outbox'
                : 'Kafka Fan-Out Workers → Redis Home ZSETs'}
            </text>
            <text x="211" y="193" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
              Write Throughput: {preset.writeOps[step]}
            </text>
            <text x="211" y="209" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Queue Lag: {preset.queueLag[step]}
            </text>

            <line
              x1="313"
              y1="122"
              x2="313"
              y2="144"
              stroke={preset.truth === 'write-lag' && step >= 1 ? 'var(--danger)' : 'var(--accent)'}
              strokeWidth="2"
              markerEnd={preset.truth === 'write-lag' && step >= 1 ? 'url(#nf-arr-bad)' : 'url(#nf-arr-acc)'}
            />

            {/* Redis Timeline Tier Box */}
            <rect className="nf-lab-anim" x="26" y="236" width="370" height="48" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="211" y="256" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {preset.fanoutMode === 'pull'
                ? 'Redis Author Outboxes: ZSET author:{id}:posts'
                : preset.fanoutMode === 'hybrid'
                ? 'Redis Home ZSETs (800 IDs) + VIP Outbox Cache'
                : 'Redis Home ZSETs: timeline:{user_id} (Post IDs only)'}
            </text>
            <text x="211" y="273" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
              Stores 8-byte Post IDs + 8-byte scores (~16 KB/user), never full post JSON
            </text>

            {/* Outer Container: Read Path (Right) */}
            <rect x="430" y="12" width="398" height="286" rx="10" fill="var(--bg-elevated)" stroke={readTone} strokeWidth="1.6" />
            <rect
              x="430"
              y="12"
              width="398"
              height="32"
              rx="10"
              fill={
                preset.truth === 'read-cliff' && step >= 1
                  ? 'var(--danger-soft)'
                  : !hydrationCacheOn && step >= 2
                  ? 'var(--warn-soft)'
                  : 'var(--teal-soft)'
              }
            />
            <text x="629" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill={readTone}>
              READ PATH · 200,000 RPS Timeline Hydration
            </text>

            {/* Reader Request Box */}
            <rect className="nf-lab-anim" x="444" y="60" width="174" height="62" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x="531" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Reader (K = 800)
            </text>
            <text x="531" y="102" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              Cursor: post_id &lt; 98421
            </text>

            {/* Timeline Merge Box */}
            <rect
              className="nf-lab-anim"
              x="644"
              y="60"
              width="170"
              height="62"
              rx="8"
              fill={preset.truth === 'read-cliff' && step >= 1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
              stroke={readTone}
              strokeWidth="1.4"
            />
            <text x="729" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={readTone}>
              ID Merge Stage
            </text>
            <text x="729" y="102" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {preset.readPathCost[step]}
            </text>

            <line
              x1="618"
              y1="91"
              x2="638"
              y2="91"
              stroke={preset.truth === 'read-cliff' && step >= 1 ? 'var(--danger)' : 'var(--accent)'}
              strokeWidth="2"
              markerEnd={preset.truth === 'read-cliff' && step >= 1 ? 'url(#nf-arr-bad)' : 'url(#nf-arr-acc)'}
            />

            {/* Hydration Stage */}
            <rect
              className="nf-lab-anim"
              x="444"
              y="150"
              width="370"
              height="68"
              rx="8"
              fill={hydrationCacheOn ? 'var(--ok-soft)' : 'var(--warn-soft)'}
              stroke={hydrationCacheOn ? 'var(--ok)' : 'var(--warn)'}
              strokeWidth="1.5"
            />
            <text
              x="629"
              y="173"
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={hydrationCacheOn ? 'var(--ok)' : 'var(--warn)'}
            >
              {hydrationCacheOn
                ? 'Post Hydration Cache: Redis MGET post:{id1..50}'
                : 'Hydration Cache OFF → Fallback to Post DB Reads!'}
            </text>
            <text x="629" y="193" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
              {hydrationCacheOn
                ? 'Hydrates author, text, media, like/reply counts in 1 RTT (~2 ms)'
                : '200k × 50 = 10M DB row lookups/sec spikes hydration +50–70 ms!'}
            </text>
            <text x="629" y="209" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Read P99: {effectiveP99}
            </text>

            <line
              x1="729"
              y1="122"
              x2="729"
              y2="144"
              stroke={hydrationCacheOn ? 'var(--ok)' : 'var(--warn)'}
              strokeWidth="2"
              markerEnd={hydrationCacheOn ? 'url(#nf-arr-ok)' : 'url(#nf-arr-warn)'}
            />

            {/* Outcome Footer Box */}
            <rect
              x="444"
              y="236"
              width="370"
              height="48"
              rx="8"
              fill={
                step < 3
                  ? 'var(--bg-subtle)'
                  : preset.truth === 'slo-met'
                  ? 'var(--ok-soft)'
                  : 'var(--danger-soft)'
              }
              stroke={stageTone}
              strokeWidth="1.4"
            />
            <text x="629" y="256" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={stageTone}>
              {step < 3
                ? `Step ${step + 1}/4 — Stepping through architecture trace...`
                : preset.truth === 'slo-met'
                ? hydrationCacheOn
                  ? 'SLO MET ✓ — Bounded Write Fan-Out & Fast MGET Read'
                  : 'HYDRATION DEGRADED ! — Re-enable MGET Cache for < 30 ms'
                : preset.truth === 'write-lag'
                ? 'FAILURE ✗ — O(50M) Write Storm Breaks Causality & Queue'
                : 'FAILURE ✗ — O(800) Scatter-Gather Read Tail Cliff'}
            </text>
            <text x="629" y="273" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {step < 3 ? 'Use Next or step pills above to advance simulation' : `Final P99: ${effectiveP99}`}
            </text>
          </svg>
        </div>

        {/* Plain-English Lab Legend (Zero External Lookup) */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.75rem',
            background: 'var(--bg-subtle)',
            fontSize: '0.75rem',
            lineHeight: 1.48,
            color: 'var(--text-secondary)',
          }}
        >
          <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
            Lab Terms (Plain English)
          </div>
          <div className="lab-grid-2" style={{ gap: '0.25rem 0.85rem' }}>
            <div style={{ minWidth: 0 }}>
              <strong>SLO &amp; P99:</strong> <code>SLO</code> (Service Level Objective) = target latency budget (&lt;
              30 ms); <code>P99</code> = 99th-percentile latency (99% of requests complete faster).
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>ZSET, ZADD &amp; ZREVRANGE:</strong> <code>ZSET</code> = Redis Sorted Set storing{' '}
              <code>(post_id, timestamp)</code>; <code>ZADD</code> inserts a post ID; <code>ZREVRANGE</code> reads the
              newest IDs in reverse order.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>MGET &amp; VIP:</strong> <code>MGET</code> = Redis Multi-Get fetching 50 hydrated post payloads in
              1 round-trip; <code>VIP</code> = Very Important Person celebrity (&gt; 100k followers) served via Pull
              outbox.
            </div>
          </div>
        </div>

        {/* POE Step Summary & Verdict */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {isVerdict && preset.truth === 'slo-met' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {isVerdict && preset.truth !== 'slo-met' && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
                {!hydrationCacheOn && step >= 2 && (
                  <span>
                    {' '}
                    <strong>(Hydration Cache OFF):</strong> Bypassing Redis <code>MGET</code> forces 200k × 50 post-row lookups onto the database, adding ~60 ms to read P99.
                  </span>
                )}
              </div>
            </div>

            {isVerdict && (
              <div className="mono" style={{ fontSize: '0.77rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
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
      </div>
    </CustomLab>
  );
}
