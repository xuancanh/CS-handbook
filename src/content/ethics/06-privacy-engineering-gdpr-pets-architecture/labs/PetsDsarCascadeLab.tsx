import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, Database, HelpCircle, RotateCcw, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'dsar' | 'pets' | 'linddun';
type DeletionStrategy = 'naive-sql' | 'crypto-shred';
type UseCaseId = 'ad-attrib' | 'fraud-psi' | 'telemetry' | 'llm-inference';
type LinddunThreat = 'Linkability' | 'Identifiability' | 'Detectability' | 'Disclosure';

interface Challenge {
  id: string;
  tab: LabTab;
  prompt: string;
  truth: string;
  explanation: string;
}

const CHALLENGES: Challenge[] = [
  {
    id: 'dsar-backup',
    tab: 'dsar',
    prompt:
      'A user invokes GDPR Art. 17 erasure. You run SQL DELETE on Postgres and drop an Iceberg snapshot, yet 30-day immutable WORM backups still hold their row. What happens if Postgres crashes on Day 12 and restores from backup?',
    truth: 'crypto-shred-prevents-resurrection',
    explanation:
      'Without cryptographic erasure (destroying the per-user DEK in KMS) or a post-restore DSAR replay log, restoring an immutable WORM backup silently "resurrects" deleted PII back into production.',
  },
  {
    id: 'pets-ohttp',
    tab: 'pets',
    prompt:
      'Why does Oblivious HTTP (OHTTP, RFC 9458) split trust across an Oblivious Relay and an Oblivious Gateway instead of sending an encrypted request directly to the Gateway?',
    truth: 'ohttp-decouples-ip-payload',
    explanation:
      'Even with TLS/HPKE payload encryption, a direct TCP connection leaks the client IP address and timing to the Gateway. OHTTP ensures the Relay sees client IP (never the HPKE payload) while the Gateway sees the decrypted payload (never the client IP).',
  },
  {
    id: 'linddun-ci',
    tab: 'linddun',
    prompt:
      'A pull request joins hashed device_id with coarse timestamp and 3-digit ZIP into a public telemetry table without differential privacy. Which LINDDUN threat does the PII lineage CI gate block?',
    truth: 'linddun-linkability',
    explanation:
      'Joining quasi-identifiers (device hash + timestamp + ZIP) across tables enables Linkability (L) and Identifiability (I) even when raw names/emails are absent—forcing the CI lineage gate to fail.',
  },
];

const CHALLENGE_OPTIONS: { id: string; label: string }[] = [
  {
    id: 'crypto-shred-prevents-resurrection',
    label: 'Restoring WORM backups resurrects deleted PII unless DEK crypto-shredding or replay logs exist',
  },
  {
    id: 'ohttp-decouples-ip-payload',
    label: 'OHTTP decouples client IP (Relay) from HPKE-encrypted request payload (Gateway)',
  },
  {
    id: 'linddun-linkability',
    label: 'LINDDUN Linkability: quasi-identifier joins re-link records across datasets',
  },
  {
    id: 'kafka-immediate-purge',
    label: 'Kafka log compaction instantly erases all segments within milliseconds of a tombstone',
  },
];

const PET_SPECS: Record<
  UseCaseId,
  {
    title: string;
    recommended: string;
    trustModel: string;
    overhead: string;
    metadataRisk: string;
    whyNotOthers: string;
  }
> = {
  'ad-attrib': {
    title: 'Cross-Site Ad Conversion Attribution',
    recommended: 'MPC (IPA) + Differential Privacy',
    trustModel: '3 non-colluding helper parties (honest majority MPC)',
    overhead: 'Medium (secret-shared match keys + batch DP output)',
    metadataRisk: 'Low if paired with OHTTP/blinded match keys',
    whyNotOthers: 'Pure FHE is too slow for billion-row joins; raw TEEs centralize trust in one vendor silicon.',
  },
  'fraud-psi': {
    title: 'Two-Bank Sanctioned Account Overlap',
    recommended: 'Private Set Intersection (PSI)',
    trustModel: 'Cryptographic semi-honest / malicious 2-party protocol',
    overhead: 'Low–Medium (OT/ECDH-PSI ~10–100ms for 100k IDs)',
    metadataRisk: 'Reveals ONLY intersection set size/IDs; zero unmatched IDs leaked',
    whyNotOthers: 'DP adds noise to exact fraud matches; clean rooms still expose raw keys to the host unless MPC-backed.',
  },
  telemetry: {
    title: 'Browser Crash & Feature Histogram Telemetry',
    recommended: 'OHTTP (RFC 9458) + Prio / Shuffle DP',
    trustModel: 'Non-colluding Relay/Gateway + Split-Report Aggregators',
    overhead: 'Very Low (~1 RTT proxy + lightweight secret shares)',
    metadataRisk: 'IP stripped at Relay; payload bounded by DP/SNIP proofs',
    whyNotOthers: 'Full FHE/MPC over general circuits is unnecessary for additive histograms.',
  },
  'llm-inference': {
    title: 'Confidential Enterprise Prompt Inference on Cloud GPUs',
    recommended: 'Confidential GPU TEE (H100 CC + Intel TDX) + Attestation',
    trustModel: 'Hardware root-of-trust (NVIDIA/Intel) + remote attestation',
    overhead: 'Low (~5–12% PCIe encryption overhead)',
    metadataRisk: 'Prompt lengths/timing side channels still require padding & batching',
    whyNotOthers: 'FHE transformer inference currently incurs 1,000x–10,000x latency overhead.',
  },
};

export function PetsDsarCascadeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('dsar');

  // Tab 1: DSAR Cascade
  const [strategy, setStrategy] = useState<DeletionStrategy>('naive-sql');
  const [cascadeStep, setCascadeStep] = useState<number>(3);
  const [restoreBackup, setRestoreBackup] = useState<boolean>(false);

  // Tab 2: PETs Selector & OHTTP
  const [useCase, setUseCase] = useState<UseCaseId>('ad-attrib');

  // Tab 3: LINDDUN & CI Lineage Gate
  const [prChange, setPrChange] = useState<'quasi-join' | 'unannotated-pii' | 'dp-agg'>('quasi-join');
  const [flaggedThreat, setFlaggedThreat] = useState<LinddunThreat>('Linkability');

  // Challenge
  const [challengeIdx, setChallengeIdx] = useState<number>(0);
  const [guess, setGuess] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, strategy, useCase, prChange] }
  );

  const dsarNodes = useMemo(() => {
    return [
      {
        name: '1. OLTP Postgres',
        naiveStatus: cascadeStep >= 1 ? (restoreBackup ? 'RESURRECTED!' : 'Row Deleted') : 'PII Active',
        shredStatus: cascadeStep >= 1 ? 'DEK Destroyed (Ciphertext Unreadable)' : 'DEK Active',
        naiveOk: cascadeStep >= 1 && !restoreBackup,
        shredOk: cascadeStep >= 1,
      },
      {
        name: '2. Kafka Event Log',
        naiveStatus: cascadeStep >= 2 ? 'Tombstone Sent (Old segments remain 7d)' : 'Raw Event Retained',
        shredStatus: cascadeStep >= 2 ? 'Tombstone + Key Deleted (Payload Inert)' : 'Encrypted Payload',
        naiveOk: false,
        shredOk: cascadeStep >= 2,
      },
      {
        name: '3. Iceberg Lakehouse',
        naiveStatus:
          cascadeStep >= 3 ? 'MoR Delete Written (Old Parquet in Snapshot!)' : 'Parquet Active',
        shredStatus:
          cascadeStep >= 3 ? 'Key Destroyed + expire_snapshots() Scheduled' : 'Encrypted Parquet',
        naiveOk: false,
        shredOk: cascadeStep >= 3,
      },
      {
        name: '4. 30d WORM Backups',
        naiveStatus: restoreBackup ? 'Restored PII back to OLTP!' : 'Immutable Copy Still Readable',
        shredStatus: 'Ciphertext Forever Unreadable (Zero KEK/DEK)',
        naiveOk: false,
        shredOk: true,
      },
    ];
  }, [strategy, cascadeStep, restoreBackup]);

  const ciGateResult = useMemo(() => {
    if (prChange === 'quasi-join') {
      return {
        pass: false,
        reason:
          'BLOCKED: OpenLineage detected join(device_hash, zip3, ts) flowing from Tier-1 Sensitive sink into Tier-3 Analytics without k-anonymity or DP aggregation.',
        expectedThreat: 'Linkability' as LinddunThreat,
      };
    }
    if (prChange === 'unannotated-pii') {
      return {
        pass: false,
        reason:
          'BLOCKED: Protobuf schema added `string email_raw = 9;` missing required `[(privacy.tier) = SPII, (privacy.ttl_days) = 30]` annotation.',
        expectedThreat: 'Identifiability' as LinddunThreat,
      };
    }
    return {
      pass: true,
      reason:
        'PASSED: Pipeline emits Tumult DP aggregate (ε = 0.8) with OHTTP metadata stripping and verified 14-day KMS key rotation.',
      expectedThreat: 'Disclosure' as LinddunThreat,
    };
  }, [prChange]);

  const petSpec = PET_SPECS[useCase];
  const currentChallenge = CHALLENGES[challengeIdx];
  const isRight = guess === currentChallenge.truth;

  return (
    <CustomLab title="Interactive Lab: DSAR Deletion Cascades, PETs/OHTTP & LINDDUN CI Gates">
      <div className="lab-card">
        <div className="prim-controls" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`step-btn ${tab === 'dsar' ? 'active' : ''}`}
              onClick={() => {
                setTab('dsar');
                setChallengeIdx(0);
                setGuess(null);
              }}
            >
              <Database size={14} /> 1. GDPR DSAR Cascade
            </button>
            <button
              type="button"
              className={`step-btn ${tab === 'pets' ? 'active' : ''}`}
              onClick={() => {
                setTab('pets');
                setChallengeIdx(1);
                setGuess(null);
              }}
            >
              <ShieldCheck size={14} /> 2. PETs &amp; OHTTP Selector
            </button>
            <button
              type="button"
              className={`step-btn ${tab === 'linddun' ? 'active' : ''}`}
              onClick={() => {
                setTab('linddun');
                setChallengeIdx(2);
                setGuess(null);
              }}
            >
              <ShieldAlert size={14} /> 3. LINDDUN &amp; PII CI Gate
            </button>
          </div>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStrategy('naive-sql');
              setCascadeStep(3);
              setRestoreBackup(false);
              setUseCase('ad-attrib');
              setPrChange('quasi-join');
              setFlaggedThreat('Linkability');
              setGuess(null);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>

        <div ref={stageRef}>
          {tab === 'dsar' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${strategy === 'naive-sql' ? 'danger-active' : ''}`}
                  onClick={() => setStrategy('naive-sql')}
                >
                  Naive SQL DELETE + Tombstone
                </button>
                <button
                  type="button"
                  className={`step-btn ${strategy === 'crypto-shred' ? 'active' : ''}`}
                  onClick={() => setStrategy('crypto-shred')}
                >
                  Crypto-Shredding (Per-User KMS DEK)
                </button>
                <button
                  type="button"
                  className={`step-btn ${restoreBackup ? 'danger-active' : ''}`}
                  onClick={() => setRestoreBackup((v) => !v)}
                >
                  {restoreBackup ? 'Backup Restore Triggered (Day 12)' : 'Simulate Day-12 Backup Restore'}
                </button>
              </div>

              <label className="slider-control">
                <span className="kv-row">
                  <span>DSAR Propagation Stage</span>
                  <strong className="mono">Stage {cascadeStep} / 3</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={3}
                  step={1}
                  value={cascadeStep}
                  onChange={(e) => setCascadeStep(Number(e.target.value))}
                />
              </label>

              <div className="lab-grid-4">
                {dsarNodes.map((n) => {
                  const ok = strategy === 'crypto-shred' ? n.shredOk : n.naiveOk;
                  const txt = strategy === 'crypto-shred' ? n.shredStatus : n.naiveStatus;
                  return (
                    <div
                      key={n.name}
                      className="panel-box"
                      style={{
                        borderColor: ok ? 'var(--ok-border)' : 'var(--danger-border)',
                        background: ok ? 'var(--ok-soft)' : 'var(--danger-soft)',
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', marginBottom: '0.35rem' }}>{n.name}</div>
                      <div className="mono" style={{ fontSize: '0.75rem', color: ok ? 'var(--ok)' : 'var(--danger)' }}>
                        {txt}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'pets' && (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Select Privacy Engineering Workload</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {(Object.keys(PET_SPECS) as UseCaseId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={`code-step-item ${useCase === id ? 'active' : ''}`}
                      onClick={() => setUseCase(id)}
                    >
                      {PET_SPECS[id].title}
                    </button>
                  ))}
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Recommended Architecture: {petSpec.recommended}</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Trust Model</span>
                    <strong style={{ textAlign: 'right' }}>{petSpec.trustModel}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Compute / Latency</span>
                    <strong style={{ textAlign: 'right' }}>{petSpec.overhead}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Metadata Surface</span>
                    <strong style={{ textAlign: 'right' }}>{petSpec.metadataRisk}</strong>
                  </div>
                </div>
                <div className="lab-banner lab-banner--ok" style={{ marginTop: '0.7rem', fontSize: '0.8rem' }}>
                  <span>
                    <strong>Why not alternatives?</strong> {petSpec.whyNotOthers}
                  </span>
                </div>
              </div>
            </div>
          )}

          {tab === 'linddun' && (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Pull Request Schema &amp; Lineage Diff</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '0.7rem' }}>
                  <button
                    type="button"
                    className={`code-step-item ${prChange === 'quasi-join' ? 'active' : ''}`}
                    onClick={() => setPrChange('quasi-join')}
                  >
                    PR #412: Join device_hash + zip3 + ts into public analytics
                  </button>
                  <button
                    type="button"
                    className={`code-step-item ${prChange === 'unannotated-pii' ? 'active' : ''}`}
                    onClick={() => setPrChange('unannotated-pii')}
                  >
                    PR #415: Add raw email field to Protobuf without privacy tier tag
                  </button>
                  <button
                    type="button"
                    className={`code-step-item ${prChange === 'dp-agg' ? 'active' : ''}`}
                    onClick={() => setPrChange('dp-agg')}
                  >
                    PR #419: Emit OHTTP-stripped + Tumult DP (ε=0.8) cohort counts
                  </button>
                </div>

                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                  Tag primary LINDDUN category:
                </div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  {(['Linkability', 'Identifiability', 'Detectability', 'Disclosure'] as LinddunThreat[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`step-pill ${flaggedThreat === t ? 'active' : ''}`}
                      onClick={() => setFlaggedThreat(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">CI Privacy Gate Verdict</div>
                <div
                  className={`lab-banner ${ciGateResult.pass ? 'lab-banner--ok' : 'lab-banner--danger'}`}
                  style={{ fontSize: '0.82rem', marginBottom: '0.65rem' }}
                >
                  <span>{ciGateResult.reason}</span>
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Your Threat Tag</span>
                    <strong className="mono">{flaggedThreat}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Primary LINDDUN Match</span>
                    <strong
                      className="mono"
                      style={{
                        color: flaggedThreat === ciGateResult.expectedThreat ? 'var(--ok)' : 'var(--warn)',
                      }}
                    >
                      {ciGateResult.expectedThreat}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Predict -> Observe -> Explain */}
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 650, fontSize: '0.85rem' }}>
              <HelpCircle size={15} style={{ color: 'var(--accent)' }} />
              Predict → Observe → Explain ({challengeIdx + 1}/{CHALLENGES.length})
            </span>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              {CHALLENGES.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  className={`step-pill ${challengeIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setChallengeIdx(idx);
                    setTab(c.tab);
                    setGuess(null);
                  }}
                >
                  Q{idx + 1}
                </button>
              ))}
            </div>
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.55rem' }}>{currentChallenge.prompt}</div>
          <div className="check-options">
            {CHALLENGE_OPTIONS.map((opt) => {
              const chosen = guess === opt.id;
              const right = opt.id === currentChallenge.truth;
              const cls = guess ? (right ? 'correct' : chosen ? 'wrong' : '') : '';
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`check-option ${cls}`}
                  onClick={() => setGuess(opt.id)}
                >
                  <span style={{ fontSize: '0.82rem' }}>{opt.label}</span>
                </button>
              );
            })}
          </div>
          {guess && (
            <div className={`lab-banner ${isRight ? 'lab-banner--ok' : 'lab-banner--danger'}`} style={{ marginTop: '0.6rem', fontSize: '0.82rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                {isRight ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <XCircle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>{currentChallenge.explanation}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
