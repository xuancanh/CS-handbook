import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { GitMerge, Flag, Layers, ShieldAlert, Trash2, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'review' | 'flags' | 'debt';

interface ManagedFlag {
  key: string;
  kind: 'release' | 'ops' | 'experiment';
  ageDays: number;
  ttlDays: number;
  retired: boolean;
}

// Deterministic FNV-1a 32-bit hash -> bucket [0, 9999]
function deterministicBucket(flagKey: string, salt: string, userId: string): number {
  const input = `${flagKey}:${salt}:${userId}`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0) % 10000;
}

const SAMPLE_USERS = [
  'usr_101',
  'usr_102',
  'usr_103',
  'usr_104',
  'usr_105',
  'usr_106',
  'usr_107',
  'usr_108',
  'usr_109',
  'usr_110',
  'usr_111',
  'usr_112',
];

const INITIAL_FLAGS: ManagedFlag[] = [
  { key: 'checkout_v2_cutover', kind: 'release', ageDays: 42, ttlDays: 14, retired: false },
  { key: 'ml_ranker_exp', kind: 'experiment', ageDays: 29, ttlDays: 21, retired: false },
  { key: 'stripe_fallback_kill', kind: 'ops', ageDays: 180, ttlDays: 365, retired: false },
  { key: 'legacy_xml_parser_off', kind: 'release', ageDays: 65, ttlDays: 14, retired: false },
  { key: 'async_pdf_worker', kind: 'release', ageDays: 8, ttlDays: 14, retired: false },
];

export function TrunkReviewFlagLifecycleLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('flags');
  const panelRef = useRef<HTMLDivElement>(null);

  // Tab 1: Review & Trunk ergonomics
  const [prLoc, setPrLoc] = useState(200);
  const [branchDays, setBranchDays] = useState(1);

  // Tab 2: Deterministic Flag Bucketing & Kill Switch
  const [flagKey] = useState('checkout_v2_cutover');
  const [salt, setSalt] = useState('prod-2026-q1');
  const [rolloutPct, setRolloutPct] = useState(25);
  const [killSwitchTripped, setKillSwitchTripped] = useState(false);
  const [customUser, setCustomUser] = useState('usr_104');

  // Tab 3: Flag Debt & 2^K State Explosion
  const [flags, setFlags] = useState<ManagedFlag[]>(INITIAL_FLAGS);

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.72, y: 6 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [tab, killSwitchTripped, reducedMotion]);

  const reviewMetrics = useMemo(() => {
    // Empirical curve: defect detection peaks around <=200 LOC (~85%) and drops sharply past 400 LOC
    const detectionRate = Math.max(18, Math.round(92 * Math.exp(-Math.max(0, prLoc - 120) / 480)));
    const reviewWaitHours = Number((1.5 + (prLoc / 200) ** 1.45 * 3.5).toFixed(1));
    // Pairwise conflict probability grows nonlinearly with branch age & size
    const conflictRisk = Math.min(96, Math.round(100 * (1 - Math.exp(-(branchDays * prLoc) / 1400))));
    return { detectionRate, reviewWaitHours, conflictRisk };
  }, [prLoc, branchDays]);

  const userBuckets = useMemo(() => {
    const threshold = rolloutPct * 100; // out of 10,000
    return SAMPLE_USERS.map((uid) => {
      const bucket = deterministicBucket(flagKey, salt, uid);
      const inCohort = bucket < threshold;
      const enabled = !killSwitchTripped && inCohort;
      return { uid, bucket, inCohort, enabled };
    });
  }, [flagKey, salt, rolloutPct, killSwitchTripped]);

  const customBucket = deterministicBucket(flagKey, salt, customUser || 'usr_000');
  const customEnabled = !killSwitchTripped && customBucket < rolloutPct * 100;

  const activeFlags = flags.filter((f) => !f.retired);
  const expiredFlags = activeFlags.filter((f) => f.ageDays > f.ttlDays);
  const stateSpace = 2 ** activeFlags.length;

  const handleRetireExpired = () => {
    setFlags((prev) =>
      prev.map((f) => (f.ageDays > f.ttlDays ? { ...f, retired: true } : f))
    );
  };

  const handleAddFlag = () => {
    setFlags((prev) => [
      ...prev,
      {
        key: `promo_banner_${prev.length + 1}`,
        kind: 'release',
        ageDays: 22,
        ttlDays: 14,
        retired: false,
      },
    ]);
  };

  const handleReset = () => {
    setPrLoc(200);
    setBranchDays(1);
    setSalt('prod-2026-q1');
    setRolloutPct(25);
    setKillSwitchTripped(false);
    setCustomUser('usr_104');
    setFlags(INITIAL_FLAGS);
  };

  return (
    <CustomLab
      title="Code Review, Trunk Integration & Feature Flag Lifecycle Lab"
      badge="Interactive Workbench"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'review' ? 'active' : ''}`}
            onClick={() => setTab('review')}
          >
            <GitMerge size={13} /> PR Ergonomics
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'flags' ? 'active' : ''}`}
            onClick={() => setTab('flags')}
          >
            <Flag size={13} /> Bucketing &amp; Kill Switch
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'debt' ? 'active' : ''}`}
            onClick={() => setTab('debt')}
          >
            <Layers size={13} /> 2^K Flag Debt
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={panelRef}>
        {tab === 'review' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${prLoc > 400 || branchDays > 2 ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div style={{ fontSize: '0.84rem' }}>
                {prLoc <= 250 && branchDays <= 2 ? (
                  <span>
                    <strong>Atomic Trunk Cadence:</strong> {prLoc}-LOC stacked PR integrated within {branchDays}d achieves{' '}
                    <strong>{reviewMetrics.detectionRate}%</strong> defect detection and only{' '}
                    <strong>{reviewMetrics.conflictRisk}%</strong> merge-conflict risk.
                  </span>
                ) : (
                  <span>
                    <strong>Rubber-Stamp &amp; Merge-Hell Zone:</strong> At {prLoc} LOC and {branchDays}d branch lifetime, defect detection drops to{' '}
                    <strong>{reviewMetrics.detectionRate}%</strong> while conflict risk hits{' '}
                    <strong>{reviewMetrics.conflictRisk}%</strong>.
                  </span>
                )}
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Batch Size &amp; Branch Age</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <label className="slider-control">
                    <span>PR Diff Size: <strong>{prLoc} LOC</strong></span>
                    <input type="range" min={60} max={1400} step={40} value={prLoc} onChange={(e) => setPrLoc(Number(e.target.value))} />
                  </label>
                  <label className="slider-control">
                    <span>Branch Lifetime Before Merge: <strong>{branchDays} days</strong></span>
                    <input type="range" min={1} max={14} value={branchDays} onChange={(e) => setBranchDays(Number(e.target.value))} />
                  </label>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button type="button" className="step-btn" onClick={() => { setPrLoc(180); setBranchDays(1); }}>
                      Preset: Stacked Atomic PR
                    </button>
                    <button type="button" className="step-btn" onClick={() => { setPrLoc(1100); setBranchDays(10); }}>
                      Preset: 2-Week Feature Branch
                    </button>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Empirical Review Outcomes</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Reviewer Defect Detection</span>
                    <strong className="mono" style={{ color: reviewMetrics.detectionRate >= 70 ? 'var(--ok)' : 'var(--danger)' }}>
                      {reviewMetrics.detectionRate}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Expected Review Turnaround</span>
                    <strong className="mono">{reviewMetrics.reviewWaitHours} hrs</strong>
                  </div>
                  <div className="kv-row">
                    <span>Semantic / Merge Conflict Risk</span>
                    <strong className="mono" style={{ color: reviewMetrics.conflictRisk > 40 ? 'var(--danger)' : 'var(--ok)' }}>
                      {reviewMetrics.conflictRisk}%
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'flags' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${killSwitchTripped ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div style={{ fontSize: '0.84rem' }}>
                <strong>Flag <code>{flagKey}</code>:</strong>{' '}
                {killSwitchTripped ? (
                  <span style={{ color: 'var(--danger)' }}>
                    <strong>KILL SWITCH TRIPPED</strong> — 0% traffic served to new path (instant rollback without redeploy).
                  </span>
                ) : (
                  <span>
                    Rollout at <strong>{rolloutPct}%</strong> (buckets <code>0..{rolloutPct * 100 - 1}</code> of 10,000) ·{' '}
                    <code>{customUser}</code> hashes to bucket <code>{customBucket}</code> →{' '}
                    <strong>{customEnabled ? 'TREATMENT (v2)' : 'CONTROL (v1)'}</strong>
                  </span>
                )}
              </div>
              <button
                type="button"
                className={`step-btn ${killSwitchTripped ? 'danger-active' : ''}`}
                onClick={() => setKillSwitchTripped((v) => !v)}
              >
                <ShieldAlert size={13} /> {killSwitchTripped ? 'Restore Canary' : 'Trip Kill Switch'}
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Evaluator Controls</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <label className="slider-control">
                    <span>Canary Rollout Percentage: <strong>{rolloutPct}%</strong></span>
                    <input type="range" min={0} max={100} step={5} value={rolloutPct} onChange={(e) => setRolloutPct(Number(e.target.value))} />
                  </label>
                  <label className="slider-control">
                    <span>Test User ID</span>
                    <input
                      type="text"
                      value={customUser}
                      onChange={(e) => setCustomUser(e.target.value)}
                      style={{
                        padding: '0.35rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg)',
                        color: 'var(--text)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                      }}
                    />
                  </label>
                  <label className="slider-control">
                    <span>Rollout Salt (rotate only if re-randomizing)</span>
                    <input
                      type="text"
                      value={salt}
                      onChange={(e) => setSalt(e.target.value)}
                      style={{
                        padding: '0.35rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg)',
                        color: 'var(--text)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Sticky Cohort Matrix (Monotonic as % Rises)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.4rem' }}>
                  {userBuckets.map((u) => (
                    <div
                      key={u.uid}
                      style={{
                        padding: '0.35rem 0.45rem',
                        borderRadius: 'var(--radius-xs)',
                        border: `1px solid ${u.enabled ? 'var(--ok-border)' : 'var(--border)'}`,
                        background: u.enabled ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                        fontSize: '0.73rem',
                      }}
                    >
                      <div className="mono" style={{ fontWeight: 700 }}>{u.uid}</div>
                      <div className="mono" style={{ color: 'var(--text-muted)' }}>
                        b={u.bucket} · {u.enabled ? 'ON' : 'OFF'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'debt' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${expiredFlags.length > 0 ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
              <div style={{ fontSize: '0.84rem' }}>
                <strong>Active Flags: {activeFlags.length}</strong> →{' '}
                <strong>2^{activeFlags.length} = {stateSpace}</strong> runtime combinations ·{' '}
                <strong>{expiredFlags.length} expired</strong> release/experiment flags past TTL.
              </div>
              <div className="prim-controls">
                <button type="button" className="step-btn" onClick={handleAddFlag} disabled={activeFlags.length >= 10}>
                  + Add Stale Flag
                </button>
                <button type="button" className="step-btn primary" onClick={handleRetireExpired} disabled={expiredFlags.length === 0}>
                  <Trash2 size={13} /> Auto-Retire Expired ({expiredFlags.length})
                </button>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Flag Registry &amp; TTL Governance</div>
              <div className="kv-list">
                {flags.map((f) => {
                  const isExpired = !f.retired && f.ageDays > f.ttlDays;
                  return (
                    <div
                      key={f.key}
                      className="kv-row"
                      style={{
                        padding: '0.35rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        background: f.retired ? 'var(--bg-subtle)' : isExpired ? 'var(--danger-soft)' : 'var(--bg)',
                        border: `1px solid ${isExpired ? 'var(--danger-border)' : 'var(--border)'}`,
                        opacity: f.retired ? 0.6 : 1,
                      }}
                    >
                      <span className="mono">
                        <strong>{f.key}</strong> <span style={{ color: 'var(--text-muted)' }}>[{f.kind}]</span>
                      </span>
                      <span className="mono" style={{ fontSize: '0.78rem' }}>
                        {f.retired
                          ? 'RETIRED & DELETED'
                          : isExpired
                          ? `EXPIRED (${f.ageDays}d > TTL ${f.ttlDays}d)`
                          : `Healthy (${f.ageDays}d / ${f.ttlDays}d)`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
