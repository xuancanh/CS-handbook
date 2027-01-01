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

type PresetId = 'cdc-shift' | 'crdt-tombstones' | 'notif-priority-storm' | 'push-backpressure';
type ChoiceId = 'a' | 'b' | 'c';
type ChunkerMode = 'fixed-4mb' | 'fastcdc';
type CrdtMode = 'uncompacted' | 'snapshot-gc';
type QueueMode = 'shared-fifo' | 'priority-lanes';
type PushMode = 'blind-retry' | 'cb-ttl-prune';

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
  'cdc-shift': {
    id: 'cdc-shift',
    shortLabel: '1. FastCDC Boundary Shift',
    title: 'Cloud File Sync: Fixed 4 MB Chunks vs. FastCDC Content-Defined Chunking',
    subtitle: 'User inserts 1 byte at offset 0 of a 100 MB (25-chunk) design archive already synced to S3',
    question:
      'A user prepends 1 byte at offset 0 of an already-synced 100 MB file. Under Fixed 4 MB chunking vs. FastCDC rolling-hash chunking, how much must the client re-upload?',
    options: [
      { id: 'a', label: 'Fixed 4 MB re-uploads only 4 MB; FastCDC re-uploads 100 MB' },
      { id: 'b', label: 'Fixed 4 MB re-uploads all 100 MB (25/25 chunks shift); FastCDC re-uploads only ~4 MB (1 chunk)!' },
      { id: 'c', label: 'Both schemes re-upload exactly 1 byte because S3 accepts byte-range patches' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'A 100 MB archive sits in S3 as 25 content-addressed SHA-256 chunks. The user inserts 1 byte at byte 0. Predict the upload amplification for Fixed vs. FastCDC.',
      'Topology: Fixed offsets cut at multiples of 4,194,304 bytes. Shifting byte 0 pushes every single byte downstream by +1, altering all 25 SHA-256 hashes.',
      'Simulation: Fixed 4 MB misses 25/25 hashes (100 MB upload, 0% dedup). FastCDC cuts at Gear-hash zero-mask boundaries—so Chunk 0 re-syncs (~4 MB) and Chunks 1..24 match 100%!',
      'Verdict: Content-Defined Chunking (FastCDC) achieves boundary-shift immunity—turning a 100 MB re-upload into a single ~4 MB delta upload (96% bandwidth saved).',
    ],
    verdictText:
      'Fixed 4 MB chunks suffer 0% dedup on a 1-byte prepend (100 MB uploaded); FastCDC isolates the shift to Chunk 0 (~4 MB uploaded, 96% bandwidth saved).',
  },
  'crdt-tombstones': {
    id: 'crdt-tombstones',
    shortLabel: '2. CRDT Tombstones & GC',
    title: 'Collaborative Editing: Sequence CRDT Tombstone Blowup vs. Snapshot Compaction',
    subtitle: '200 concurrent edits + 120,000 historical deletes in a long-lived design spec (Yjs / RGA)',
    question:
      'Over 6 months, collaborators insert and delete 120,000 characters in a 5 KB document using an uncompacted Sequence CRDT. What happens when a new browser tab opens the doc?',
    options: [
      { id: 'a', label: 'The browser downloads 120,000 invisible deletion tombstones (> 18 MB state) and stalls hydration' },
      { id: 'b', label: 'Sequence CRDTs delete items immediately in place so wire size stays 5 KB forever' },
      { id: 'c', label: 'Operational Transformation merges client tombstones automatically without a server' },
    ],
    correctChoice: 'a',
    stepSummaries: [
      'A Sequence CRDT (RGA / Yjs) preserves causality by marking deleted characters as hidden tombstones instead of freeing memory immediately. Predict the cold-open cost after 120k deletes.',
      'Topology: Every deleted character keeps its (client_id, clock) node so late offline edits can still resolve relative positions. Uncompacted state grows monotonically with total edits.',
      'Simulation: Uncompacted CRDT state balloons to 18.4 MB (1,450 ms parse/apply) for 5 KB of visible text. Causally-stable Snapshot Compaction + Yjs GC shrinks the checkpoint to 14 KB.',
      'Verdict: Keep hot CRDT ops in a bounded WAL and run periodic Snapshot Compaction (folding causally-stable tombstones once all peers/checkpoints advance) to bound cold-open latency.',
    ],
    verdictText:
      'Uncompacted CRDT tombstones bloat a 5 KB doc to 18.4 MB (1.45 s load); Snapshot Compaction + structural GC drops wire state by 99.9% to 14 KB (18 ms load).',
  },
  'notif-priority-storm': {
    id: 'notif-priority-storm',
    shortLabel: '3. 100M-DAU Priority Lanes',
    title: 'Notification Engine: Shared Queue vs. Isolated P0/P1/P2 Lanes + Frequency Caps',
    subtitle: '10M marketing promos trigger simultaneously while 2,000/s login OTPs require P99 < 2 s',
    question:
      'A marketing campaign pushes 10M promo notifications into the same Kafka/SQS pipeline as 2,000/s 2FA One-Time Passwords (OTPs). What happens under a shared FIFO queue?',
    options: [
      { id: 'a', label: 'OTP logins wait behind millions of promo jobs, spiking OTP P99 to 45 s and failing logins!' },
      { id: 'b', label: 'Kafka prioritizes smaller OTP JSON payloads automatically ahead of marketing payloads' },
      { id: 'c', label: 'Provider circuit breakers speed up APNs/FCM by 10× during marketing spikes' },
    ],
    correctChoice: 'a',
    stepSummaries: [
      '10,000,000 promo notifications flood the notification router alongside 2,000/s critical 2FA OTPs. Predict OTP delivery latency in a single shared queue.',
      'Topology: Even with 500 push/SMS workers draining at 25k/s, a shared backlog of 10M promos creates a 400-second queue drain wall in front of newly arriving OTPs.',
      'Simulation: Shared FIFO collapses OTP P99 to 45,000 ms (login abandonment). Isolated P0_OTP / P1_TXN / P2_MKTG queues + per-user frequency caps hold OTP P99 at 420 ms.',
      'Verdict: Physically separate P0_OTP topics/worker pools from P2_MARKETING, deduplicate on idempotency_key, and enforce Redis frequency caps before enqueueing.',
    ],
    verdictText:
      'Shared FIFO buries OTPs behind 10M promos (45 s P99); dedicated P0_OTP priority lanes + frequency caps cut wasted marketing fan-out and hold OTP P99 at 420 ms.',
  },
  'push-backpressure': {
    id: 'push-backpressure',
    shortLabel: '4. APNs/FCM Backpressure',
    title: 'Push Storm Containment: Blind Retries vs. Circuit Breaker + 410 Token Prune + TTL',
    subtitle: 'FCM suffers a 45 s brownout (HTTP 429) and 18% of stored device tokens are stale (410 Gone)',
    question:
      'During a breaking-news push storm, FCM throttles with HTTP 429 and 18% of device tokens return 410 Unregistered. Workers retry immediately with no TTL expiry. What ensues?',
    options: [
      { id: 'a', label: 'Retries clear the backlog 2× faster once FCM finishes throttling' },
      { id: 'b', label: 'A 10× push retry cascade saturates HTTP/2 streams and wakes users 2 hours late with stale news' },
      { id: 'c', label: 'HTTP 410 responses are automatically ignored by FCM so workers save bandwidth' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'A breaking-news event hits FCM HTTP 429 backpressure while 18% of target tokens are uninstalled devices (410 Gone). Predict what blind retries + infinite TTL cause.',
      'Topology: Unbounded immediate retries multiply HTTP/2 stream concurrency by 8–10× while dead tokens keep re-entering the retry queue alongside stale breaking-news alerts.',
      'Simulation: Blind retries create 280k req/s amplification (91% drop/timeout). Circuit breaker + AIMD HTTP/2 pacing + 410 token pruning + 5 min TTL expiry restores clean delivery.',
      'Verdict: Immediately prune 410 Unregistered tokens, shed expired alerts via expires_at TTL checks, and pace HTTP/2 push pools with AIMD + provider circuit breakers.',
    ],
    verdictText:
      'Blind retries amplify load to 280k req/s with stale 2-hour-late pushes; 410 token pruning + TTL expiry + AIMD circuit breaking stabilizes delivery at 99.4% fresh goodput.',
  },
};

const STEP_LABELS = [
  '0. Predict (POE)',
  '1. System Topology',
  '2. Observe Simulation',
  '3. Explain & Guardrail',
] as const;

export function SyncCollabNotificationsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('cdc-shift');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<ChoiceId | null>(null);

  const [chunkerMode, setChunkerMode] = useState<ChunkerMode>('fixed-4mb');
  const [crdtMode, setCrdtMode] = useState<CrdtMode>('uncompacted');
  const [queueMode, setQueueMode] = useState<QueueMode>('shared-fifo');
  const [pushMode, setPushMode] = useState<PushMode>('blind-retry');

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
        '.scn-lab-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    {
      scope: containerRef,
      dependencies: [step, presetId, chunkerMode, crdtMode, queueMode, pushMode, reducedMotion],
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

  const cdcStats =
    chunkerMode === 'fixed-4mb'
      ? {
          label: 'Fixed 4 MB Offset Chunking',
          changedChunks: '25 / 25 Chunks Dirty',
          uploadMb: '100.0 MB Re-Uploaded',
          dedupPct: '0% Dedup Savings',
          tone: 'danger' as const,
        }
      : {
          label: 'FastCDC Gear-Hash Chunking',
          changedChunks: '1 / 25 Chunks Dirty',
          uploadMb: '4.0 MB Delta Uploaded',
          dedupPct: '96% Bandwidth Saved',
          tone: 'ok' as const,
        };

  const crdtStats =
    crdtMode === 'uncompacted'
      ? {
          label: 'Uncompacted CRDT Op-Log',
          wireSize: '18.4 MB (120k Tombstones)',
          coldOpenMs: '1,450 ms Parse Stall',
          convergence: 'Converges (Bloated RAM)',
          tone: 'danger' as const,
        }
      : {
          label: 'Snapshot Compaction + Yjs GC',
          wireSize: '14 KB Compacted Snapshot',
          coldOpenMs: '18 ms Instant Open',
          convergence: 'Strong Eventual ✓',
          tone: 'ok' as const,
        };

  const queueStats =
    queueMode === 'shared-fifo'
      ? {
          label: 'Single Shared FIFO Queue',
          otpP99: '45,000 ms (Login Timeout)',
          promoDrain: '10M Uncapped Blasts',
          otpSuccess: '38% (User Abandonment)',
          tone: 'danger' as const,
        }
      : {
          label: 'Isolated P0/P1/P2 + Freq Caps',
          otpP99: '420 ms (< 2 s SLO)',
          promoDrain: '6.2M Sent (3.8M Capped)',
          otpSuccess: '99.94% Delivered',
          tone: 'ok' as const,
        };

  const pushStats =
    pushMode === 'blind-retry'
      ? {
          label: 'Blind Immediate Retries (No TTL)',
          reqRate: '280,000 req/s Storm (10×)',
          staleTokens: '18% Re-Tried Forever',
          freshDelivery: '9% Fresh (2h Stale Alerts)',
          tone: 'danger' as const,
        }
      : {
          label: 'Circuit Breaker + 410 Prune + TTL',
          reqRate: '28,000 req/s (AIMD Paced)',
          staleTokens: 'Pruned on First 410',
          freshDelivery: '99.4% Within 5 min TTL',
          tone: 'ok' as const,
        };

  return (
    <CustomLab
      title="Cloud Sync (FastCDC), CRDT Compaction & 100M-DAU Notification Storm Lab"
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
              setChunkerMode('fixed-4mb');
              setCrdtMode('uncompacted');
              setQueueMode('shared-fifo');
              setPushMode('blind-retry');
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

        {/* Scenario Header & Mode Toggles */}
        <div className="panel-box scn-lab-anim" style={{ padding: '0.7rem 0.9rem' }}>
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

            {presetId === 'cdc-shift' && (
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${chunkerMode === 'fixed-4mb' ? 'active' : ''}`}
                  onClick={() => setChunkerMode('fixed-4mb')}
                >
                  Fixed 4 MB
                </button>
                <button
                  type="button"
                  className={`step-pill ${chunkerMode === 'fastcdc' ? 'active' : ''}`}
                  onClick={() => setChunkerMode('fastcdc')}
                >
                  FastCDC Rolling Hash
                </button>
              </div>
            )}

            {presetId === 'crdt-tombstones' && (
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${crdtMode === 'uncompacted' ? 'active' : ''}`}
                  onClick={() => setCrdtMode('uncompacted')}
                >
                  Uncompacted Log
                </button>
                <button
                  type="button"
                  className={`step-pill ${crdtMode === 'snapshot-gc' ? 'active' : ''}`}
                  onClick={() => setCrdtMode('snapshot-gc')}
                >
                  Snapshot + GC
                </button>
              </div>
            )}

            {presetId === 'notif-priority-storm' && (
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${queueMode === 'shared-fifo' ? 'active' : ''}`}
                  onClick={() => setQueueMode('shared-fifo')}
                >
                  Shared FIFO
                </button>
                <button
                  type="button"
                  className={`step-pill ${queueMode === 'priority-lanes' ? 'active' : ''}`}
                  onClick={() => setQueueMode('priority-lanes')}
                >
                  P0/P1/P2 + Freq Caps
                </button>
              </div>
            )}

            {presetId === 'push-backpressure' && (
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${pushMode === 'blind-retry' ? 'active' : ''}`}
                  onClick={() => setPushMode('blind-retry')}
                >
                  Blind Retries
                </button>
                <button
                  type="button"
                  className={`step-pill ${pushMode === 'cb-ttl-prune' ? 'active' : ''}`}
                  onClick={() => setPushMode('cb-ttl-prune')}
                >
                  CB + 410 Prune + TTL
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Step 0 Prediction Card */}
        {step === 0 && (
          <div className="panel-box scn-lab-anim" style={{ borderColor: 'var(--accent-border)' }}>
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
        <div className="panel-box scn-lab-anim" style={{ padding: '0.65rem' }}>
          {presetId === 'cdc-shift' && (
            <svg
              viewBox="0 0 840 256"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Fixed 4 MB chunk boundary shift versus FastCDC content-defined chunking"
            >
              <rect x="14" y="12" width="466" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                100 MB File + 1-Byte Prepend at Offset 0
              </text>

              <text x="30" y="60" fontSize="8.4" fontWeight="700" fill="var(--text-secondary)">
                Original S3 Chunks (SHA-256 Content-Addressed):
              </text>
              {[0, 1, 2, 3, 4].map((idx) => {
                const x = 30 + idx * 86;
                return (
                  <g key={`orig-${idx}`}>
                    <rect x={x} y="70" width="78" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                    <text x={x + 39} y="92" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
                      C{idx}..{idx === 4 ? '24' : ''}
                    </text>
                  </g>
                );
              })}

              <text x="30" y="136" fontSize="8.4" fontWeight="700" fill="var(--text-secondary)">
                After +1 Byte Prepend ({showTopology ? cdcStats.label : 'Chunker Active'}):
              </text>
              {[0, 1, 2, 3, 4].map((idx) => {
                const x = 30 + idx * 86;
                const dirty = chunkerMode === 'fixed-4mb' ? true : idx === 0;
                const color = !showObservation ? 'var(--text-muted)' : dirty ? 'var(--danger)' : 'var(--ok)';
                const soft = !showObservation ? 'var(--bg-elevated)' : dirty ? 'var(--danger-soft)' : 'var(--ok-soft)';
                return (
                  <g key={`new-${idx}`}>
                    <rect x={x} y="146" width="78" height="44" rx="6" fill={soft} stroke={color} strokeWidth="1.4" />
                    <text x={x + 39} y="166" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {dirty ? `C${idx}*` : `C${idx}`}
                    </text>
                    <text x={x + 39} y="181" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill={color}>
                      {showObservation ? (dirty ? 'UPLOAD' : 'DEDUP ✓') : '?'}
                    </text>
                  </g>
                );
              })}

              <text x="247" y="226" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                {chunkerMode === 'fixed-4mb'
                  ? 'Fixed offsets shift every boundary by +1 B -> 25/25 hash misses'
                  : 'Gear hash zero-mask resynchronizes at end of Chunk 0'}
              </text>

              <rect x="494" y="12" width="332" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="512" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Delta Sync Bandwidth Impact
              </text>

              <rect x="512" y="54" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="72" fontSize="8.0" fill="var(--text-muted)">Invalidated S3 Chunks</text>
              <text x="526" y="89" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(cdcStats.tone) : 'var(--text)'}>
                {showObservation ? cdcStats.changedChunks : '? / 25'}
              </text>

              <rect x="512" y="108" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="126" fontSize="8.0" fill="var(--text-muted)">Bytes Pushed Over Mobile/WAN</text>
              <text x="526" y="143" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(cdcStats.tone) : 'var(--text)'}>
                {showObservation ? cdcStats.uploadMb : '? MB'}
              </text>

              <rect x="512" y="162" width="296" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="180" fontSize="8.0" fill="var(--text-muted)">Deduplication Ratio</text>
              <text x="526" y="196" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(cdcStats.tone) : 'var(--text)'}>
                {showObservation ? cdcStats.dedupPct : '? %'}
              </text>

              <text x="660" y="226" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                POST /blocks/check skips existing SHA-256 chunks
              </text>
            </svg>
          )}

          {presetId === 'crdt-tombstones' && (
            <svg
              viewBox="0 0 840 256"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Sequence CRDT tombstone memory bloat versus causally-stable snapshot compaction"
            >
              <rect x="14" y="12" width="466" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Collaborative Document State (5 KB Live Text · 120k Deletes)
              </text>

              <rect x="28" y="56" width="206" height="84" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
              <text x="131" y="78" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {crdtMode === 'uncompacted' ? 'Raw RGA / Yjs Op-Log' : 'Compacted Checkpoint'}
              </text>
              <text x="131" y="98" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                {crdtMode === 'uncompacted' ? '5k live chars + 120k tombstones' : '5k live chars (GC’d tombstones)'}
              </text>
              <text x="131" y="118" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(crdtStats.tone) : 'var(--text-muted)'}>
                {showObservation ? crdtStats.wireSize : '? MB'}
              </text>

              <rect x="256" y="56" width="210" height="84" rx="8" fill={showObservation ? toneSoft(crdtStats.tone) : 'var(--bg-elevated)'} stroke={showObservation ? toneColor(crdtStats.tone) : 'var(--border-strong)'} strokeWidth="1.5" />
              <text x="361" y="78" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                New Tab Cold-Open
              </text>
              <text x="361" y="98" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                State Vector Sync + Hydrate
              </text>
              <text x="361" y="118" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(crdtStats.tone) : 'var(--text-muted)'}>
                {showObservation ? crdtStats.coldOpenMs : '? ms'}
              </text>

              <rect x="28" y="158" width="438" height="48" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="247" y="178" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                Presence Ephemerals (Cursors / Selections): Throttled 80 ms · Bypass Op-Log &amp; DB
              </text>
              <text x="247" y="195" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                Only durable doc edits enter the WAL; snapshots fold causally-stable tombstones every 500 ops
              </text>

              <text x="247" y="228" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                Active Storage: {crdtStats.label}
              </text>

              <rect x="494" y="12" width="332" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="512" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Workspace Sync Telemetry
              </text>

              <rect x="512" y="54" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="72" fontSize="8.0" fill="var(--text-muted)">Document Payload on Wire</text>
              <text x="526" y="89" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(crdtStats.tone) : 'var(--text)'}>
                {showObservation ? crdtStats.wireSize : '? KB'}
              </text>

              <rect x="512" y="108" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="126" fontSize="8.0" fill="var(--text-muted)">Client Hydration Time</text>
              <text x="526" y="143" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(crdtStats.tone) : 'var(--text)'}>
                {showObservation ? crdtStats.coldOpenMs : '? ms'}
              </text>

              <rect x="512" y="162" width="296" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="180" fontSize="8.0" fill="var(--text-muted)">Concurrent Merge Invariant</text>
              <text x="526" y="196" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {showObservation ? crdtStats.convergence : 'Pending'}
              </text>

              <text x="660" y="228" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                Snapshot GC bounds memory without losing SEC
              </text>
            </svg>
          )}

          {presetId === 'notif-priority-storm' && (
            <svg
              viewBox="0 0 840 256"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Notification priority lanes isolating P0 OTPs from 10 million P2 marketing promos"
            >
              <rect x="14" y="12" width="466" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                100M-DAU Router: 2k/s OTPs + 10M Marketing Blast
              </text>

              <rect x="28" y="54" width="136" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
              <text x="96" y="76" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                P0_OTP (2k/s)
              </text>
              <text x="96" y="95" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                2FA / Fraud Alerts
              </text>

              <rect x="28" y="132" width="136" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
              <text x="96" y="154" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                P2_MKTG (10M)
              </text>
              <text x="96" y="173" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                Batch Promo Push
              </text>

              <rect x="194" y="54" width="136" height="136" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="262" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {queueMode === 'shared-fifo' ? 'Shared Topic' : 'Router + Caps'}
              </text>
              <text x="262" y="108" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
                {queueMode === 'shared-fifo' ? '10M FIFO backlog' : 'Dedup + Freq Cap'}
              </text>
              <text x="262" y="130" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
                {queueMode === 'shared-fifo' ? 'OTPs stuck at tail!' : 'Dedicated P0 Pool'}
              </text>
              <text x="262" y="156" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(queueStats.tone) : 'var(--text-muted)'}>
                {showObservation ? (queueMode === 'shared-fifo' ? '400 s Wait Wall' : 'Fast-Path P0 ✓') : '?'}
              </text>

              <rect x="356" y="54" width="110" height="136" rx="8" fill={showObservation ? toneSoft(queueStats.tone) : 'var(--bg-elevated)'} stroke={showObservation ? toneColor(queueStats.tone) : 'var(--border-strong)'} strokeWidth="1.5" />
              <text x="411" y="88" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Send Workers
              </text>
              <text x="411" y="112" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                APNs / FCM / SMS
              </text>
              <text x="411" y="138" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(queueStats.tone) : 'var(--text-muted)'}>
                {showObservation ? (queueMode === 'shared-fifo' ? 'OTP Timeout' : '420 ms P99') : '? ms'}
              </text>

              <text x="247" y="226" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                Active Topology: {queueStats.label}
              </text>

              <rect x="494" y="12" width="332" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="512" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                OTP SLO &amp; Frequency Cap Outcome
              </text>

              <rect x="512" y="54" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="72" fontSize="8.0" fill="var(--text-muted)">P0 OTP Delivery Latency (SLO &lt; 2 s)</text>
              <text x="526" y="89" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(queueStats.tone) : 'var(--text)'}>
                {showObservation ? queueStats.otpP99 : '? ms'}
              </text>

              <rect x="512" y="108" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="126" fontSize="8.0" fill="var(--text-muted)">Marketing Fan-Out Volume</text>
              <text x="526" y="143" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showObservation ? queueStats.promoDrain : '?'}
              </text>

              <rect x="512" y="162" width="296" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="180" fontSize="8.0" fill="var(--text-muted)">2FA Login Completion Rate</text>
              <text x="526" y="196" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(queueStats.tone) : 'var(--text)'}>
                {showObservation ? queueStats.otpSuccess : '? %'}
              </text>

              <text x="660" y="226" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                Isolate P0 topics + worker pools from batch promos
              </text>
            </svg>
          )}

          {presetId === 'push-backpressure' && (
            <svg
              viewBox="0 0 840 256"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="APNs and FCM HTTP/2 backpressure handling with circuit breakers and 410 token pruning"
            >
              <rect x="14" y="12" width="466" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                APNs / FCM HTTP/2 Brownout (429 Throttle + 18% 410 Stale)
              </text>

              <rect x="28" y="60" width="132" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
              <text x="94" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Push Dispatch
              </text>
              <text x="94" y="102" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                {pushMode === 'blind-retry' ? 'No TTL check' : 'Drop if now > exp'}
              </text>
              <text x="94" y="118" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
                28k base req/s
              </text>

              <rect x="186" y="60" width="142" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
              <text x="257" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                HTTP/2 Pacer
              </text>
              <text x="257" y="102" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
                {pushMode === 'blind-retry' ? '10× blind retry' : 'AIMD + Breaker'}
              </text>
              <text x="257" y="118" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(pushStats.tone) : 'var(--text-muted)'}>
                {showObservation ? pushStats.reqRate : '? req/s'}
              </text>

              <rect x="354" y="60" width="112" height="72" rx="8" fill={showObservation ? toneSoft(pushStats.tone) : 'var(--bg-elevated)'} stroke={showObservation ? toneColor(pushStats.tone) : 'var(--border-strong)'} strokeWidth="1.5" />
              <text x="410" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                FCM / APNs
              </text>
              <text x="410" y="102" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
                429 + 410 Gone
              </text>
              <text x="410" y="118" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(pushStats.tone) : 'var(--text-muted)'}>
                {pushMode === 'blind-retry' ? 'Stream Exhaust' : '410 -> Pruned'}
              </text>

              <rect x="28" y="152" width="438" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="247" y="174" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Token Hygiene: APNs 410 Unregistered / FCM UNREGISTERED -&gt; Tombstone Device Token
              </text>
              <text x="247" y="192" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
                Stops permanent wasted fan-out and respects breaking-news TTL expiry windows
              </text>

              <text x="247" y="228" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                Active Mode: {pushStats.label}
              </text>

              <rect x="494" y="12" width="332" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="512" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Push Storm Containment
              </text>

              <rect x="512" y="54" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="72" fontSize="8.0" fill="var(--text-muted)">Outbound HTTP/2 Push Rate</text>
              <text x="526" y="89" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(pushStats.tone) : 'var(--text)'}>
                {showObservation ? pushStats.reqRate : '? req/s'}
              </text>

              <rect x="512" y="108" width="296" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="126" fontSize="8.0" fill="var(--text-muted)">Dead Token Disposition (18% 410s)</text>
              <text x="526" y="143" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(pushStats.tone) : 'var(--text)'}>
                {showObservation ? pushStats.staleTokens : '?'}
              </text>

              <rect x="512" y="162" width="296" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="526" y="180" fontSize="8.0" fill="var(--text-muted)">Fresh Delivery Before TTL</text>
              <text x="526" y="196" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(pushStats.tone) : 'var(--text)'}>
                {showObservation ? pushStats.freshDelivery : '? %'}
              </text>

              <text x="660" y="228" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                AIMD + 410 pruning + TTL prevent retry cascades
              </text>
            </svg>
          )}
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner scn-lab-anim ${bannerClass}`}>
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

        {/* Plain-English Lab Glossary */}
        <div className="panel-box scn-lab-anim" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title">Lab Vocabulary Key (Plain-English Definitions)</div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.4rem 0.9rem',
              fontSize: '0.76rem',
              lineHeight: 1.46,
              color: 'var(--text-secondary)',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <strong>FastCDC:</strong> Fast Content-Defined Chunking—uses a rolling Gear hash to cut file blocks at
              byte-content boundaries so insertions only shift one chunk.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>SHA-256:</strong> 256-bit cryptographic hash producing a unique content fingerprint used as each
              immutable S3 block&apos;s storage key.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>WAN:</strong> Wide Area Network—the public internet link between user devices and cloud data
              centers where upload bandwidth is scarce.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>RGA (Replicated Growable Array):</strong> Sequence CRDT algorithm assigning unique causal IDs and
              left-neighbor links so concurrent text edits merge identically.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>Yjs:</strong> High-performance open-source Sequence CRDT library using run-length encoded item
              structs and structural garbage collection (GC).
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>CRDT (Conflict-Free Replicated Data Type):</strong> Replicated data structure whose concurrent
              updates commute without requiring central locking.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>SEC (Strong Eventual Consistency):</strong> Guarantee that any two peers who have received the
              same set of CRDT updates arrive at the exact same state regardless of order.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>OTP (One-Time Password):</strong> Short-lived login or verification code (typically expiring in
              minutes) that fails user sign-in if delayed.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>2FA (Two-Factor Authentication):</strong> Secondary login verification step (such as an SMS or
              push OTP) requiring sub-2-second delivery.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>APNs (Apple Push Notification service):</strong> Apple&apos;s cloud push gateway delivering mobile
              notifications to iOS/macOS devices over persistent HTTP/2.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>FCM (Firebase Cloud Messaging):</strong> Google&apos;s push notification gateway routing mobile and
              web push alerts via HTTP/2 APIs.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>FIFO (First-In, First-Out):</strong> Single-lane queue draining items strictly in arrival order—allowing
              a 10M marketing blast to block new OTPs behind it.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>410 Gone:</strong> Permanent HTTP/APNs status (<code>410 Unregistered</code>) meaning the user
              uninstalled the app and the device token must be deleted immediately.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>429 (Too Many Requests):</strong> HTTP rate-limit signal from APNs/FCM telling workers to slow
              down rather than retry immediately.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>AIMD (Additive Increase / Multiplicative Decrease):</strong> Pacing rule that halves sending
              concurrency on <code>429</code> throttling and slowly ramps back up on success.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>HTTP/2:</strong> Multiplexed binary transport protocol allowing ~100 concurrent push streams over
              one long-lived encrypted TCP/TLS socket.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>TTL (Time To Live):</strong> Maximum freshness deadline (<code>expires_at</code>) after which a
              delayed breaking-news or flash-sale alert is dropped instead of sent late.
            </div>
            <div style={{ minWidth: 0 }}>
              <strong>CB (Circuit Breaker):</strong> Fault-isolation guard that stops hammering a degraded SMS/push
              vendor after repeated <code>429/503</code> errors and routes to a backup.
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
