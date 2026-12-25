import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  FileText,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ScenarioId = 'search' | 'concurrency' | 'crash';

interface FileRowView {
  text: string;
  tone?: 'normal' | 'accent' | 'ok' | 'warn' | 'danger';
  badge?: string;
}

interface LabStep {
  phase: string;
  status: 'ok' | 'warn' | 'danger';
  summary: string;
  flat: {
    badge: string;
    badgeTone: 'accent' | 'warn' | 'danger';
    progressPct?: number;
    rows: FileRowView[];
    metricLabel: string;
    metricValue: string;
    verdict: string;
  };
  dbms: {
    badge: string;
    badgeTone: 'accent' | 'ok' | 'warn';
    progressPct?: number;
    rows: FileRowView[];
    metricLabel: string;
    metricValue: string;
    verdict: string;
  };
}

const SCENARIOS: Record<ScenarioId, { label: string; subtitle: string; steps: LabStep[] }> = {
  search: {
    label: 'A. Find 1 User in 10M Rows',
    subtitle: 'Lookup query: Find user id = 8,421,093 in an unsorted 10,000,000-row table (~1.2 GiB)',
    steps: [
      {
        phase: 'Query arrives: Find user id = 8,421,093',
        status: 'ok',
        summary:
          'Both systems receive the exact same request. The append-only flat file has no directory of where each user lives; the DBMS maintains a 4-level sorted lookup index over 8 KiB pages.',
        flat: {
          badge: 'READY',
          badgeTone: 'accent',
          progressPct: 0,
          rows: [
            { text: '49102,aria,aria@mail.com,$420', tone: 'normal' },
            { text: '9182301,ben,ben@mail.com,$180', tone: 'normal' },
            { text: '… 10,000,000 unsorted CSV lines …', tone: 'normal' },
            { text: '8421093,maya,maya@mail.com,$910', tone: 'accent', badge: 'TARGET' },
          ],
          metricLabel: 'Rows checked',
          metricValue: '0 / 10,000,000',
          verdict: 'Must start at byte 0 and read line-by-line.',
        },
        dbms: {
          badge: 'READY',
          badgeTone: 'accent',
          progressPct: 0,
          rows: [
            { text: 'Hop 1 · Root page (8 KiB): [1..5M] | [5M..10M]', tone: 'accent', badge: 'LEVEL 1' },
            { text: 'Hop 2 · Internal L1 (8 KiB): [7.5M..10M]', tone: 'normal', badge: 'LEVEL 2' },
            { text: 'Hop 3 · Internal L2 (8 KiB): [8.40M..8.45M]', tone: 'normal', badge: 'LEVEL 3' },
            { text: 'Hop 4 · Leaf page #41,208 (8 KiB): id 8,421,093', tone: 'normal', badge: 'LEVEL 4' },
          ],
          metricLabel: 'Pages visited',
          metricValue: '0 / 4 pages (0 KiB)',
          verdict: 'Will follow 4 sorted index hops directly to Leaf page #41,208.',
        },
      },
      {
        phase: 'Scanning disk vs. following 4 index hops',
        status: 'warn',
        summary:
          'The flat file has no choice but to read millions of unrelated unsorted lines from disk (O(N) linear scan). The DBMS traverses 4 sorted index levels (4 × 8 KiB = 32 KiB) straight to Leaf page #41,208 (O(log N)).',
        flat: {
          badge: 'SCANNING O(N)',
          badgeTone: 'warn',
          progressPct: 58,
          rows: [
            { text: 'Lines 1..4,000,000 (IDs 49102, 9182301, …) → miss', tone: 'warn' },
            { text: 'Lines 4,000,001..5,800,000 → still scanning…', tone: 'warn', badge: 'READING' },
            { text: 'NVMe bandwidth pegged reading ~708 MiB', tone: 'warn' },
            { text: 'Line ~8,421,093: maya (not reached yet)', tone: 'normal' },
          ],
          metricLabel: 'Data read so far',
          metricValue: '708 MiB (5.8M rows)',
          verdict: 'Every single lookup re-reads hundreds of mebibytes.',
        },
        dbms: {
          badge: 'INDEX JUMP O(log N)',
          badgeTone: 'ok',
          progressPct: 100,
          rows: [
            { text: '1. Root (Buffer Pool): 8.42M > 5M → right', tone: 'ok' },
            { text: '2. Internal L1 → 3. Internal L2 (Buffer Pool)', tone: 'ok' },
            { text: '4. Read Leaf page #41,208 (8 KiB) from NVMe', tone: 'ok' },
            { text: 'FOUND: 8421093,maya,maya@mail.com,$910', tone: 'ok', badge: 'HIT' },
          ],
          metricLabel: 'Pages visited',
          metricValue: '4 hops (32 KiB · ≤0.2 ms)',
          verdict: 'Done in ~0.2 ms cold (4 SSD reads) or ~50 µs warm (1 leaf SSD read).',
        },
      },
      {
        phase: 'Outcome: O(N) full scan collapses under load',
        status: 'danger',
        summary:
          'Scanning ~1.00 GiB sequentially at ~2.0 GiB/s takes ~500 ms (~2 queries/sec max). Traversing 4 × 8 KiB index pages (32 KiB) finishes in ~0.2 ms cold (~50 µs warm) — 2,500× faster and ~32,000× less data touched.',
        flat: {
          badge: 'SLOW: ~500 ms',
          badgeTone: 'danger',
          progressPct: 100,
          rows: [
            { text: 'Scanned 8,421,093 unsorted lines sequentially', tone: 'danger' },
            { text: 'Read ~1.00 GiB from NVMe SSD for 1 single row', tone: 'danger' },
            { text: 'Throughput collapses to ~2 lookups/sec', tone: 'danger', badge: 'BOTTLENECK' },
            { text: '8421093,maya,maya@mail.com,$910', tone: 'normal' },
          ],
          metricLabel: 'Latency / I/O',
          metricValue: '~500 ms · 1.00 GiB',
          verdict: 'Unusable for interactive apps with millions of rows.',
        },
        dbms: {
          badge: 'FAST: ≤0.2 ms',
          badgeTone: 'ok',
          progressPct: 100,
          rows: [
            { text: '4 index hops = 4 × 8 KiB = 32 KiB visited', tone: 'ok' },
            { text: 'Cold: 4 × 50 µs ≈ 0.2 ms · Warm cache: ~50 µs', tone: 'ok' },
            { text: 'Scales to 100M+ rows in just 4–5 index hops', tone: 'ok', badge: '2,500× FASTER' },
            { text: '8421093,maya,maya@mail.com,$910', tone: 'ok' },
          ],
          metricLabel: 'Latency / I/O',
          metricValue: '~0.2 ms · 32 KiB',
          verdict: 'Sub-millisecond lookups even at massive scale.',
        },
      },
    ],
  },
  concurrency: {
    label: 'B. Two Concurrent Transfers',
    subtitle: 'Alice has $500. Worker 1 deposits +$100 while Worker 2 withdraws -$50. Correct final balance: $550.',
    steps: [
      {
        phase: 'Two web workers arrive at the exact same millisecond',
        status: 'ok',
        summary:
          'Worker 1 wants to add $100 to Alice’s account. Worker 2 wants to subtract $50. Both start while Alice’s balance is $500.',
        flat: {
          badge: 'BOTH READ $500',
          badgeTone: 'warn',
          rows: [
            { text: 'users.csv → alice,$500', tone: 'accent' },
            { text: 'Worker 1 reads: balance = $500', tone: 'warn', badge: 'READ' },
            { text: 'Worker 2 reads: balance = $500 (same time!)', tone: 'warn', badge: 'READ' },
          ],
          metricLabel: 'Expected balance',
          metricValue: '$550',
          verdict: 'Both workers hold stale copies of $500 in memory.',
        },
        dbms: {
          badge: 'COORDINATING',
          badgeTone: 'accent',
          rows: [
            { text: 'Row alice: $500 (protected by Transaction Mgr)', tone: 'accent' },
            { text: 'Worker 1 starts Txn #1: acquires write turn', tone: 'ok', badge: 'ACTIVE' },
            { text: 'Worker 2 starts Txn #2: waits for Txn #1', tone: 'normal', badge: 'QUEUED' },
          ],
          metricLabel: 'Expected balance',
          metricValue: '$550',
          verdict: 'Transaction Manager prevents conflicting simultaneous edits.',
        },
      },
      {
        phase: 'Worker 1 writes $600 — then Worker 2 overwrites it!',
        status: 'danger',
        summary:
          'In the flat file, Worker 1 saves $600, but milliseconds later Worker 2 computes $500 - $50 = $450 from its stale copy and overwrites the file. The DBMS runs Txn #2 only on Txn #1’s committed $600.',
        flat: {
          badge: 'LOST UPDATE!',
          badgeTone: 'danger',
          rows: [
            { text: 'Worker 1 writes: alice,$600 (+$100)', tone: 'normal' },
            { text: 'Worker 2 writes: alice,$450 ($500 - $50!)', tone: 'danger', badge: 'CLOBBERED' },
            { text: 'users.csv now says: alice,$450', tone: 'danger' },
          ],
          metricLabel: 'File balance',
          metricValue: '$450 (WRONG!)',
          verdict: 'Worker 1’s $100 deposit was silently erased.',
        },
        dbms: {
          badge: 'ISOLATED ORDER',
          badgeTone: 'ok',
          rows: [
            { text: 'Txn #1 commits: alice = $600 (+$100)', tone: 'ok', badge: 'COMMIT' },
            { text: 'Txn #2 now reads fresh value: $600', tone: 'ok' },
            { text: 'Txn #2 commits: alice = $550 ($600 - $50)', tone: 'ok', badge: 'COMMIT' },
          ],
          metricLabel: 'Table balance',
          metricValue: '$550 (EXACT)',
          verdict: 'Each transaction sees a clean, consistent balance.',
        },
      },
      {
        phase: 'Outcome: Silent data corruption vs. guaranteed isolation',
        status: 'danger',
        summary:
          'Neither worker threw an error in the flat file — both returned "200 OK" to the user, yet $100 vanished forever. A DBMS isolates concurrent updates so results match running them one at a time.',
        flat: {
          badge: '$100 VANISHED',
          badgeTone: 'danger',
          rows: [
            { text: 'Final users.csv: alice,$450', tone: 'danger', badge: 'ERROR -$100' },
            { text: 'Both API calls reported "Success"!', tone: 'danger' },
            { text: 'Coarse global file lock would stall all readers', tone: 'warn' },
          ],
          metricLabel: 'Audit check',
          metricValue: 'FAIL ($450 ≠ $550)',
          verdict: 'Race conditions corrupt shared files silently.',
        },
        dbms: {
          badge: 'EXACT BALANCE',
          badgeTone: 'ok',
          rows: [
            { text: 'Final table row: alice,$550', tone: 'ok', badge: 'VERIFIED' },
            { text: 'Zero lost updates across thousands of workers', tone: 'ok' },
            { text: 'Other accounts (Bob, Carol) stay unblocked', tone: 'ok' },
          ],
          metricLabel: 'Audit check',
          metricValue: 'PASS ($550 = $550)',
          verdict: 'Fine-grained concurrency keeps data exact and fast.',
        },
      },
    ],
  },
  crash: {
    label: 'C. Power Loss Mid-Transfer',
    subtitle: 'Transfer $200 from Alice ($500) to Bob ($300). Bank total must remain exactly $800.',
    steps: [
      {
        phase: 'Step 1: Debit $200 from Alice’s account',
        status: 'ok',
        summary:
          'A transfer requires two separate updates: Alice -$200 and Bob +$200. The flat file edits Alice’s line right away; the DBMS stages both edits inside one indivisible transaction.',
        flat: {
          badge: 'WRITING LINE 1',
          badgeTone: 'warn',
          rows: [
            { text: 'alice,$300  ← updated on disk (-$200)', tone: 'warn', badge: 'WRITTEN' },
            { text: 'bob,$300    ← not updated yet!', tone: 'normal', badge: 'PENDING' },
            { text: 'Bank total right now: $600', tone: 'warn' },
          ],
          metricLabel: 'Total money',
          metricValue: '$600 (mid-edit)',
          verdict: 'File is temporarily inconsistent while waiting for step 2.',
        },
        dbms: {
          badge: 'STAGING TXN',
          badgeTone: 'accent',
          rows: [
            { text: 'BEGIN TRANSACTION', tone: 'accent' },
            { text: '  Debit alice: $500 → $300 (uncommitted)', tone: 'normal' },
            { text: '  Credit bob:  $300 → $500 (not committed yet)', tone: 'normal' },
          ],
          metricLabel: 'Committed total',
          metricValue: '$800 (unchanged)',
          verdict: 'Changes are not finalized until both succeed together.',
        },
      },
      {
        phase: '⚡ SUDDEN POWER LOSS before Bob is credited!',
        status: 'danger',
        summary:
          'The server crashes instantly after Step 1 and before Step 2 finishes. RAM is wiped to zero. Only whatever bytes already reached disk survive.',
        flat: {
          badge: '⚡ CRASHED!',
          badgeTone: 'danger',
          rows: [
            { text: 'alice,$300  (already flushed to disk)', tone: 'danger', badge: 'DEBITED' },
            { text: 'bob,$300    (credit NEVER happened!)', tone: 'danger', badge: 'MISSING' },
            { text: 'Or worse: half-written bytes "bob,$5..."', tone: 'danger' },
          ],
          metricLabel: 'Disk state',
          metricValue: 'TORN / CORRUPT',
          verdict: 'Half the transfer succeeded; the other half vanished.',
        },
        dbms: {
          badge: '⚡ CRASHED (SAFE)',
          badgeTone: 'warn',
          rows: [
            { text: 'Write-Ahead Log (WAL) has NO "COMMIT" record', tone: 'warn', badge: 'INCOMPLETE' },
            { text: 'Power restored → DBMS runs crash recovery', tone: 'accent' },
            { text: 'Unfinished transfer automatically rolled back', tone: 'ok' },
          ],
          metricLabel: 'Recovery action',
          metricValue: 'Clean Rollback',
          verdict: 'Because COMMIT never finished, DBMS undoes Alice’s debit.',
        },
      },
      {
        phase: 'Outcome after reboot: Torn file vs. All-or-Nothing safety',
        status: 'danger',
        summary:
          'After rebooting, the flat file permanently destroyed $200 of customer money. The DBMS guarantees All-or-Nothing updates: either both Alice and Bob change, or neither does.',
        flat: {
          badge: '$200 DESTROYED',
          badgeTone: 'danger',
          rows: [
            { text: 'alice,$300 | bob,$300', tone: 'danger', badge: 'SUM = $600' },
            { text: '$200 permanently disappeared from the bank', tone: 'danger' },
            { text: 'Manual forensic repair required at 3 AM', tone: 'danger' },
          ],
          metricLabel: 'Bank invariant',
          metricValue: 'BROKEN ($600 ≠ $800)',
          verdict: 'No automatic recovery when crashes strike mid-write.',
        },
        dbms: {
          badge: 'ALL-OR-NOTHING',
          badgeTone: 'ok',
          rows: [
            { text: 'alice,$500 | bob,$300', tone: 'ok', badge: 'SUM = $800' },
            { text: 'Client sees transfer failed and can safely retry', tone: 'ok' },
            { text: 'Once COMMIT returns OK, data survives crashes', tone: 'ok' },
          ],
          metricLabel: 'Bank invariant',
          metricValue: 'PRESERVED ($800)',
          verdict: 'Crash recovery guarantees clean, consistent state automatically.',
        },
      },
    ],
  },
};

function toneColor(tone?: FileRowView['tone']): string {
  switch (tone) {
    case 'ok':
      return 'var(--ok)';
    case 'warn':
      return 'var(--warn)';
    case 'danger':
      return 'var(--danger)';
    case 'accent':
      return 'var(--accent)';
    default:
      return 'var(--text-secondary)';
  }
}

function toneBg(tone?: FileRowView['tone']): string {
  switch (tone) {
    case 'ok':
      return 'var(--ok-soft)';
    case 'warn':
      return 'var(--warn-soft)';
    case 'danger':
      return 'var(--danger-soft)';
    case 'accent':
      return 'var(--accent-soft)';
    default:
      return 'var(--bg-subtle)';
  }
}

export function FlatFileFailureLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenarioId, setScenarioId] = useState<ScenarioId>('search');
  const [stepIdx, setStepIdx] = useState(0);
  const scopeRef = useRef<HTMLDivElement>(null);
  const flatCardRef = useRef<HTMLDivElement>(null);
  const dbmsCardRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const flatBarRef = useRef<HTMLDivElement>(null);
  const dbmsBarRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS[scenarioId];
  const step = scenario.steps[stepIdx] ?? scenario.steps[0];

  useGSAP(
    () => {
      const dur = reducedMotion ? 0 : 0.32;

      if (flatBarRef.current && step.flat.progressPct !== undefined) {
        gsap.to(flatBarRef.current, {
          width: `${step.flat.progressPct}%`,
          duration: reducedMotion ? 0 : 0.45,
          ease: 'power2.out',
        });
      }
      if (dbmsBarRef.current && step.dbms.progressPct !== undefined) {
        gsap.to(dbmsBarRef.current, {
          width: `${step.dbms.progressPct}%`,
          duration: reducedMotion ? 0 : 0.35,
          ease: 'power2.out',
        });
      }

      if (!reducedMotion && flatCardRef.current) {
        if (step.flat.badgeTone === 'danger') {
          gsap.fromTo(
            flatCardRef.current,
            { x: -6 },
            { x: 0, duration: 0.36, ease: 'elastic.out(1.2, 0.35)' }
          );
        } else {
          gsap.fromTo(
            flatCardRef.current,
            { opacity: 0.78 },
            { opacity: 1, duration: dur, ease: 'power2.out' }
          );
        }
      }

      if (!reducedMotion && dbmsCardRef.current) {
        gsap.fromTo(
          dbmsCardRef.current,
          { opacity: 0.8, y: 3 },
          { opacity: 1, y: 0, duration: dur, ease: 'power2.out' }
        );
      }

      if (!reducedMotion && bannerRef.current) {
        gsap.fromTo(
          bannerRef.current,
          { opacity: 0.7, y: 4 },
          { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
        );
      }
    },
    { scope: scopeRef, dependencies: [scenarioId, stepIdx, reducedMotion] }
  );

  const selectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setStepIdx(0);
  };

  return (
    <div ref={scopeRef}>
      <CustomLab
        title="Flat File (users.csv) vs. Database Engine"
        badge="Failure Simulator"
        actions={
          <>
            <button
              type="button"
              className="step-btn"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="slide-counter">
              {stepIdx + 1} / {scenario.steps.length}
            </span>
            <button
              type="button"
              className="step-btn primary"
              disabled={stepIdx === scenario.steps.length - 1}
              onClick={() => setStepIdx((i) => Math.min(scenario.steps.length - 1, i + 1))}
            >
              Next <ChevronRight size={14} />
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => setStepIdx(0)}
              title="Reset scenario"
            >
              <RotateCcw size={13} />
            </button>
          </>
        }
      >
        {/* Scenario Picker */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <div className="step-pills">
            {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${scenarioId === id ? 'active' : ''}`}
                onClick={() => selectScenario(id)}
              >
                {SCENARIOS[id].label}
              </button>
            ))}
          </div>
          <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {scenario.subtitle}
          </span>
        </div>

        {/* Side-by-side comparison */}
        <div className="lab-grid-2">
          {/* Flat File Panel */}
          <div
            ref={flatCardRef}
            className="panel-box"
            style={{
              borderTop: `3px solid ${
                step.flat.badgeTone === 'danger'
                  ? 'var(--danger)'
                  : step.flat.badgeTone === 'warn'
                  ? 'var(--warn)'
                  : 'var(--accent)'
              }`,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.86rem' }}>
                <FileText size={15} style={{ color: 'var(--danger)' }} />
                <span>Raw Flat File (users.csv)</span>
              </div>
              <span
                className="status-pill mono"
                style={{
                  borderColor:
                    step.flat.badgeTone === 'danger'
                      ? 'var(--danger-border)'
                      : step.flat.badgeTone === 'warn'
                      ? 'var(--warn-border)'
                      : 'var(--accent-border)',
                  background:
                    step.flat.badgeTone === 'danger'
                      ? 'var(--danger-soft)'
                      : step.flat.badgeTone === 'warn'
                      ? 'var(--warn-soft)'
                      : 'var(--accent-soft)',
                  color:
                    step.flat.badgeTone === 'danger'
                      ? 'var(--danger)'
                      : step.flat.badgeTone === 'warn'
                      ? 'var(--warn)'
                      : 'var(--accent)',
                }}
              >
                {step.flat.badge}
              </span>
            </div>

            {step.flat.progressPct !== undefined && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  <span>Linear File Scan Progress</span>
                  <span className="mono">{step.flat.progressPct}% of file read</span>
                </div>
                <div className="metric-track" style={{ height: 10 }}>
                  <div
                    ref={flatBarRef}
                    style={{
                      width: `${step.flat.progressPct}%`,
                      height: '100%',
                      background: step.flat.badgeTone === 'danger' ? 'var(--danger)' : 'var(--warn)',
                      borderRadius: 3,
                    }}
                  />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
              {step.flat.rows.map((row, idx) => (
                <div
                  key={idx}
                  className="mono"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.36rem 0.55rem',
                    borderRadius: 'var(--radius-xs)',
                    background: toneBg(row.tone),
                    border: '1px solid var(--border)',
                    fontSize: '0.75rem',
                    color: toneColor(row.tone),
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {row.text}
                  </span>
                  {row.badge && (
                    <span
                      style={{
                        fontSize: '0.66rem',
                        fontWeight: 700,
                        padding: '0.08rem 0.35rem',
                        borderRadius: 4,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-strong)',
                        flexShrink: 0,
                      }}
                    >
                      {row.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 'auto',
                paddingTop: '0.45rem',
                borderTop: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: '0.5rem',
                fontSize: '0.78rem',
              }}
            >
              <span style={{ color: 'var(--text-muted)' }}>{step.flat.metricLabel}:</span>
              <strong
                className="mono"
                style={{ color: step.flat.badgeTone === 'danger' ? 'var(--danger)' : 'var(--text)' }}
              >
                {step.flat.metricValue}
              </strong>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{step.flat.verdict}</div>
          </div>

          {/* DBMS Panel */}
          <div
            ref={dbmsCardRef}
            className="panel-box"
            style={{
              borderTop: `3px solid ${
                step.dbms.badgeTone === 'ok'
                  ? 'var(--ok)'
                  : step.dbms.badgeTone === 'warn'
                  ? 'var(--warn)'
                  : 'var(--accent)'
              }`,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.86rem' }}>
                <Database size={15} style={{ color: 'var(--ok)' }} />
                <span>Database Engine (DBMS)</span>
              </div>
              <span
                className="status-pill mono"
                style={{
                  borderColor:
                    step.dbms.badgeTone === 'ok'
                      ? 'var(--ok-border)'
                      : step.dbms.badgeTone === 'warn'
                      ? 'var(--warn-border)'
                      : 'var(--accent-border)',
                  background:
                    step.dbms.badgeTone === 'ok'
                      ? 'var(--ok-soft)'
                      : step.dbms.badgeTone === 'warn'
                      ? 'var(--warn-soft)'
                      : 'var(--accent-soft)',
                  color:
                    step.dbms.badgeTone === 'ok'
                      ? 'var(--ok)'
                      : step.dbms.badgeTone === 'warn'
                      ? 'var(--warn)'
                      : 'var(--accent)',
                }}
              >
                {step.dbms.badge}
              </span>
            </div>

            {step.dbms.progressPct !== undefined && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  <span>Indexed Lookup Progress</span>
                  <span className="mono">{step.dbms.progressPct === 100 ? 'Complete (4 hops · 32 KiB)' : '0 / 4 hops'}</span>
                </div>
                <div className="metric-track" style={{ height: 10 }}>
                  <div
                    ref={dbmsBarRef}
                    style={{
                      width: `${step.dbms.progressPct}%`,
                      height: '100%',
                      background: 'var(--ok)',
                      borderRadius: 3,
                    }}
                  />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
              {step.dbms.rows.map((row, idx) => (
                <div
                  key={idx}
                  className="mono"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.36rem 0.55rem',
                    borderRadius: 'var(--radius-xs)',
                    background: toneBg(row.tone),
                    border: '1px solid var(--border)',
                    fontSize: '0.75rem',
                    color: toneColor(row.tone),
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {row.text}
                  </span>
                  {row.badge && (
                    <span
                      style={{
                        fontSize: '0.66rem',
                        fontWeight: 700,
                        padding: '0.08rem 0.35rem',
                        borderRadius: 4,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-strong)',
                        flexShrink: 0,
                      }}
                    >
                      {row.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 'auto',
                paddingTop: '0.45rem',
                borderTop: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: '0.5rem',
                fontSize: '0.78rem',
              }}
            >
              <span style={{ color: 'var(--text-muted)' }}>{step.dbms.metricLabel}:</span>
              <strong className="mono" style={{ color: 'var(--ok)' }}>
                {step.dbms.metricValue}
              </strong>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{step.dbms.verdict}</div>
          </div>
        </div>

        {/* Step Explanation Banner */}
        <div
          ref={bannerRef}
          className={`lab-banner ${
            step.status === 'danger'
              ? 'lab-banner--danger'
              : step.status === 'warn'
              ? 'lab-banner--warn'
              : 'lab-banner--ok'
          }`}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {step.status === 'danger' ? (
              scenarioId === 'crash' ? (
                <Zap size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : step.status === 'warn' ? (
              <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.85rem' }}>
              <strong>{step.phase}:</strong> {step.summary}
            </div>
          </div>
        </div>
      </CustomLab>
    </div>
  );
}
