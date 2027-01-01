import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CalendarClock, ChevronLeft, ChevronRight, Layers, RotateCcw, ShieldAlert, Table2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'windows' | 'temporal';
type WinFunc = 'SUM' | 'MAX' | 'LAST_VALUE' | 'RANKING';
type FrameMode = 'ROWS' | 'RANGE' | 'GROUPS';
type FrameBounds = 'UNB_CUR' | '1P_CUR' | '1P_1F' | 'UNB_UNB';
type ExcludeClause = 'NO OTHERS' | 'CURRENT ROW' | 'TIES' | 'GROUP';

interface LedgerRow {
  idx: number; // 0-based physical order
  id: number;
  day: number;
  amt: number;
}

const SAMPLE_ROWS: LedgerRow[] = [
  { idx: 0, id: 101, day: 1, amt: 10 },
  { idx: 1, id: 102, day: 2, amt: 30 },
  { idx: 2, id: 103, day: 2, amt: 20 },
  { idx: 3, id: 104, day: 4, amt: 50 },
  { idx: 4, id: 105, day: 4, amt: 40 },
  { idx: 5, id: 106, day: 7, amt: 15 },
];

function getPeerBounds(rows: LedgerRow[], idx: number): [number, number] {
  const day = rows[idx].day;
  let lo = idx;
  let hi = idx;
  while (lo > 0 && rows[lo - 1].day === day) lo--;
  while (hi < rows.length - 1 && rows[hi + 1].day === day) hi++;
  return [lo, hi];
}

function getUniqueDays(rows: LedgerRow[]): number[] {
  const days: number[] = [];
  for (const r of rows) {
    if (days[days.length - 1] !== r.day) days.push(r.day);
  }
  return days;
}

function computeFrameIndices(
  rows: LedgerRow[],
  curIdx: number,
  mode: FrameMode,
  bounds: FrameBounds,
  exclude: ExcludeClause
): { included: number[]; excluded: number[] } {
  const n = rows.length;
  const curDay = rows[curIdx].day;
  const [peerLo, peerHi] = getPeerBounds(rows, curIdx);
  let raw: number[] = [];

  if (mode === 'ROWS') {
    const start =
      bounds === 'UNB_CUR' || bounds === 'UNB_UNB'
        ? 0
        : Math.max(0, curIdx - 1);
    const end =
      bounds === 'UNB_UNB'
        ? n - 1
        : bounds === '1P_1F'
        ? Math.min(n - 1, curIdx + 1)
        : curIdx;
    for (let i = start; i <= end; i++) raw.push(i);
  } else if (mode === 'RANGE') {
    const minDay =
      bounds === 'UNB_CUR' || bounds === 'UNB_UNB' ? -Infinity : curDay - 1;
    const maxDay =
      bounds === 'UNB_UNB'
        ? Infinity
        : bounds === '1P_1F'
        ? curDay + 1
        : curDay;
    for (let i = 0; i < n; i++) {
      if (rows[i].day >= minDay && rows[i].day <= maxDay) raw.push(i);
    }
  } else {
    // GROUPS
    const days = getUniqueDays(rows);
    const curGroupIdx = days.indexOf(curDay);
    const minGroupIdx =
      bounds === 'UNB_CUR' || bounds === 'UNB_UNB'
        ? 0
        : Math.max(0, curGroupIdx - 1);
    const maxGroupIdx =
      bounds === 'UNB_UNB'
        ? days.length - 1
        : bounds === '1P_1F'
        ? Math.min(days.length - 1, curGroupIdx + 1)
        : curGroupIdx;
    const allowedDays = new Set(days.slice(minGroupIdx, maxGroupIdx + 1));
    for (let i = 0; i < n; i++) {
      if (allowedDays.has(rows[i].day)) raw.push(i);
    }
  }

  const excluded: number[] = [];
  const included: number[] = [];
  for (const i of raw) {
    const isSelf = i === curIdx;
    const isPeer = i >= peerLo && i <= peerHi;
    const drop =
      (exclude === 'CURRENT ROW' && isSelf) ||
      (exclude === 'TIES' && isPeer && !isSelf) ||
      (exclude === 'GROUP' && isPeer);
    if (drop) excluded.push(i);
    else included.push(i);
  }
  return { included, excluded };
}

function formatBoundsSql(bounds: FrameBounds): string {
  switch (bounds) {
    case 'UNB_CUR':
      return 'BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW';
    case '1P_CUR':
      return 'BETWEEN 1 PRECEDING AND CURRENT ROW';
    case '1P_1F':
      return 'BETWEEN 1 PRECEDING AND 1 FOLLOWING';
    case 'UNB_UNB':
      return 'BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING';
  }
}

interface BitemporalTuple {
  id: string;
  salary: string;
  validFrom: number; // month 1..6 (Jan..Jun)
  validTo: number;
  sysFrom: number; // month 1..6
  sysTo: number; // 7 means infinity
  tone: 'accent' | 'ok' | 'purple';
  note: string;
}

const BITEMPORAL_TUPLES: BitemporalTuple[] = [
  {
    id: 'v1',
    salary: '$100k',
    validFrom: 1,
    validTo: 6,
    sysFrom: 1,
    sysTo: 3,
    tone: 'accent',
    note: 'Original record inserted Jan 1 (valid Jan–Jun); superseded on Mar 1',
  },
  {
    id: 'v2a',
    salary: '$100k',
    validFrom: 1,
    validTo: 2,
    sysFrom: 3,
    sysTo: 7,
    tone: 'purple',
    note: 'Split slice kept for Jan–Feb after Mar 1 retroactive raise',
  },
  {
    id: 'v2b',
    salary: '$110k',
    validFrom: 2,
    validTo: 6,
    sysFrom: 3,
    sysTo: 7,
    tone: 'ok',
    note: 'Retroactive correction recorded Mar 1: $110k effective Feb 1',
  },
];

const MONTHS = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', '∞'];

export function SqlWindowsAndTemporalLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('windows');

  // Window state
  const [winFunc, setWinFunc] = useState<WinFunc>('SUM');
  const [frameMode, setFrameMode] = useState<FrameMode>('RANGE');
  const [bounds, setBounds] = useState<FrameBounds>('UNB_CUR');
  const [exclude, setExclude] = useState<ExcludeClause>('NO OTHERS');
  const [selectedRow, setSelectedRow] = useState(1);

  // Temporal state
  const [sysQueryMonth, setSysQueryMonth] = useState<2 | 4>(4); // Feb vs Apr
  const [validQueryMonth, setValidQueryMonth] = useState<1 | 2 | 5>(2); // Jan vs Feb vs May
  const [testOverlap, setTestOverlap] = useState(false);

  const animRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !animRef.current) return;
      gsap.fromTo(
        animRef.current,
        { opacity: 0.88, y: 4 },
        { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, selectedRow, frameMode, bounds, exclude, winFunc, sysQueryMonth, validQueryMonth, testOverlap] }
  );

  const rowOutputs = useMemo(() => {
    return SAMPLE_ROWS.map((row, idx) => {
      if (winFunc === 'RANKING') {
        const rn = idx + 1;
        let rank = 1;
        let dense = 1;
        for (let j = 0; j < idx; j++) {
          if (SAMPLE_ROWS[j].day < row.day) {
            rank = idx + 1;
            if (j === 0 || SAMPLE_ROWS[j].day !== SAMPLE_ROWS[j - 1].day) {
              // recompute cleanly below
            }
          }
        }
        // exact rank & dense_rank
        rank = SAMPLE_ROWS.findIndex((r) => r.day === row.day) + 1;
        const distinctBefore = new Set(
          SAMPLE_ROWS.filter((r) => r.day < row.day).map((r) => r.day)
        ).size;
        dense = distinctBefore + 1;
        return {
          display: `rn=${rn} · rk=${rank} · dr=${dense}`,
          frameSize: idx + 1,
        };
      }
      const { included } = computeFrameIndices(SAMPLE_ROWS, idx, frameMode, bounds, exclude);
      const vals = included.map((i) => SAMPLE_ROWS[i].amt);
      if (vals.length === 0) return { display: 'NULL', frameSize: 0 };
      if (winFunc === 'SUM') {
        return {
          display: String(vals.reduce((a, b) => a + b, 0)),
          frameSize: vals.length,
        };
      }
      if (winFunc === 'MAX') {
        return { display: String(Math.max(...vals)), frameSize: vals.length };
      }
      return { display: String(vals[vals.length - 1]), frameSize: vals.length };
    });
  }, [winFunc, frameMode, bounds, exclude]);

  const activeFrame = useMemo(
    () => computeFrameIndices(SAMPLE_ROWS, selectedRow, frameMode, bounds, exclude),
    [selectedRow, frameMode, bounds, exclude]
  );

  const engineTelemetry = useMemo(() => {
    if (winFunc === 'RANKING') {
      return {
        algo: 'Single-Pass Peer Comparator',
        complexity: 'O(N) streaming over sorted partition',
        tone: 'ok' as const,
        note: 'Ranking functions compare only adjacent ORDER BY keys; zero frame buffer needed.',
      };
    }
    if (winFunc === 'SUM' && exclude === 'NO OTHERS' && bounds !== 'UNB_UNB') {
      return {
        algo: 'Two-Pointer Incremental Ring Buffer',
        complexity: 'O(N) total · O(1) amortized/row',
        tone: 'ok' as const,
        note: 'SUM is invertible: WindowAgg adds entering rows and subtracts leaving rows without re-scanning.',
      };
    }
    if (winFunc === 'MAX' && (bounds === '1P_CUR' || bounds === '1P_1F') && exclude === 'NO OTHERS') {
      return {
        algo: 'Segment Tree / Monotonic Deque (DuckDB/Umbra)',
        complexity: 'O(N log N) (Segment Tree) vs. O(N·W) naive Tuplestore',
        tone: 'accent' as const,
        note: 'MAX is associative but NOT invertible (cannot subtract leaving max). Naive Postgres Tuplestore re-scans the frame; DuckDB uses a Segment Tree.',
      };
    }
    if (exclude !== 'NO OTHERS' || (frameMode === 'RANGE' && bounds === 'UNB_CUR')) {
      return {
        algo:
          exclude !== 'NO OTHERS'
            ? 'Excluded-Peer Tuplestore Scan'
            : 'RANGE Peer-Group Frame Buffer',
        complexity: exclude !== 'NO OTHERS' ? 'O(N·W) worst-case without custom split tree' : 'O(N) for SUM · O(N²) naive MAX on wide frames',
        tone: 'warn' as const,
        note:
          frameMode === 'RANGE' && bounds === 'UNB_CUR'
            ? 'Default SQL OVER (ORDER BY day) uses RANGE! Rows 102 & 103 share day=2 so both absorb each other.'
            : 'EXCLUDE removes self/peers from the active frame, breaking simple cumulative-prefix reuse.',
      };
    }
    return {
      algo: 'Full-Partition Cache + Broadcast',
      complexity: 'O(N) single partition pass',
      tone: 'ok' as const,
      note: 'UNBOUNDED PRECEDING .. UNBOUNDED FOLLOWING computes the aggregate once per partition and copies it to every row.',
    };
  }, [winFunc, frameMode, bounds, exclude]);

  const activeBitemporalMatch = useMemo(() => {
    return BITEMPORAL_TUPLES.find(
      (t) =>
        validQueryMonth >= t.validFrom &&
        validQueryMonth < t.validTo &&
        sysQueryMonth >= t.sysFrom &&
        sysQueryMonth < t.sysTo
    );
  }, [sysQueryMonth, validQueryMonth]);

  const sqlPreview = useMemo(() => {
    if (winFunc === 'RANKING') {
      return `SELECT id, day, amt, ROW_NUMBER() OVER w, RANK() OVER w, DENSE_RANK() OVER w FROM ledger WINDOW w AS (ORDER BY day);`;
    }
    const excl = exclude === 'NO OTHERS' ? '' : ` EXCLUDE ${exclude}`;
    return `SELECT id, day, amt, ${winFunc}(amt) OVER (ORDER BY day ${frameMode} ${formatBoundsSql(bounds)}${excl}) FROM ledger;`;
  }, [winFunc, frameMode, bounds, exclude]);

  return (
    <CustomLab
      title="Interactive Lab: Window Frames, WindowAgg & Bitemporal Schemas"
      badge="Live Simulator"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'windows' ? 'active' : ''}`}
            onClick={() => setTab('windows')}
          >
            <Table2 size={13} /> Window Frames &amp; WindowAgg
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'temporal' ? 'active' : ''}`}
            onClick={() => setTab('temporal')}
          >
            <CalendarClock size={13} /> Bitemporal &amp; WITHOUT OVERLAPS
          </button>
        </div>
      }
    >
      <div ref={animRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {tab === 'windows' ? (
          <>
            {/* Controls Bar */}
            <div
              className="panel-box"
              style={{
                padding: '0.55rem 0.7rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="step-pills">
                  {(['SUM', 'MAX', 'LAST_VALUE', 'RANKING'] as WinFunc[]).map((fn) => (
                    <button
                      key={fn}
                      type="button"
                      className={`step-pill ${winFunc === fn ? 'active' : ''}`}
                      onClick={() => setWinFunc(fn)}
                    >
                      {fn === 'RANKING' ? 'RANK / DENSE_RANK' : `${fn}(amt)`}
                    </button>
                  ))}
                </div>

                {winFunc !== 'RANKING' && (
                  <div className="step-pills">
                    {(['ROWS', 'RANGE', 'GROUPS'] as FrameMode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={`step-pill ${frameMode === m ? 'active' : ''}`}
                        onClick={() => setFrameMode(m)}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {winFunc !== 'RANKING' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="step-pills">
                    {(
                      [
                        ['UNB_CUR', 'UNBOUNDED .. CURRENT'],
                        ['1P_CUR', '1 PRECEDING .. CURRENT'],
                        ['1P_1F', '1 PRECEDING .. 1 FOLLOWING'],
                        ['UNB_UNB', 'UNBOUNDED .. UNBOUNDED'],
                      ] as [FrameBounds, string][]
                    ).map(([b, lbl]) => (
                      <button
                        key={b}
                        type="button"
                        className={`step-pill ${bounds === b ? 'active' : ''}`}
                        onClick={() => setBounds(b)}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>

                  <div className="step-pills">
                    {(['NO OTHERS', 'CURRENT ROW', 'TIES', 'GROUP'] as ExcludeClause[]).map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        className={`step-pill ${exclude === ex ? 'active' : ''}`}
                        onClick={() => setExclude(ex)}
                      >
                        EXCL: {ex}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  padding: '0.35rem 0.55rem',
                  borderRadius: 5,
                  background: 'var(--bg-code)',
                  border: '1px solid var(--border)',
                  color: 'var(--accent)',
                  overflowX: 'auto',
                  whiteSpace: 'nowrap',
                }}
              >
                {sqlPreview}
              </div>
            </div>

            <div className="lab-grid-2" style={{ gap: '0.65rem', alignItems: 'stretch' }}>
              {/* Interactive Row Table */}
              <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.65rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <span className="panel-box-title" style={{ margin: 0, fontSize: '0.78rem' }}>
                    Click a Row to Inspect Its Active Frame
                  </span>
                  <div className="prim-controls">
                    <button
                      type="button"
                      className="step-btn"
                      disabled={selectedRow === 0}
                      onClick={() => setSelectedRow((r) => Math.max(0, r - 1))}
                    >
                      <ChevronLeft size={13} />
                    </button>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      Row {selectedRow + 1}/6
                    </span>
                    <button
                      type="button"
                      className="step-btn"
                      disabled={selectedRow === SAMPLE_ROWS.length - 1}
                      onClick={() => setSelectedRow((r) => Math.min(SAMPLE_ROWS.length - 1, r + 1))}
                    >
                      <ChevronRight size={13} />
                    </button>
                  </div>
                </div>

                <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                  <thead>
                    <tr>
                      <th>id</th>
                      <th>day</th>
                      <th>amt</th>
                      <th>Frame</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SAMPLE_ROWS.map((r, idx) => {
                      const isCur = idx === selectedRow;
                      const isInc = winFunc !== 'RANKING' && activeFrame.included.includes(idx);
                      const isExc = winFunc !== 'RANKING' && activeFrame.excluded.includes(idx);
                      return (
                        <tr
                          key={r.id}
                          onClick={() => setSelectedRow(idx)}
                          style={{
                            cursor: 'pointer',
                            background: isCur
                              ? 'var(--accent-soft)'
                              : isInc
                              ? 'var(--ok-soft)'
                              : isExc
                              ? 'var(--warn-soft)'
                              : undefined,
                            opacity: winFunc !== 'RANKING' && !isCur && !isInc && !isExc ? 0.52 : 1,
                          }}
                        >
                          <td className="mono" style={{ fontWeight: isCur ? 700 : 500 }}>
                            {r.id}
                          </td>
                          <td className="mono">
                            d={r.day}
                            {(r.day === 2 || r.day === 4) && (
                              <span style={{ fontSize: '0.65rem', color: 'var(--purple)', marginLeft: 4 }}>
                                (tie)
                              </span>
                            )}
                          </td>
                          <td className="mono">${r.amt}</td>
                          <td className="mono" style={{ fontSize: '0.68rem' }}>
                            {winFunc === 'RANKING' ? (
                              isCur ? 'current' : '—'
                            ) : isInc ? (
                              <span style={{ color: 'var(--ok)', fontWeight: 700 }}>
                                {isCur ? 'CUR+IN' : 'IN'}
                              </span>
                            ) : isExc ? (
                              <span style={{ color: 'var(--warn)', fontWeight: 700 }}>EXCL</span>
                            ) : (
                              '—'
                            )}
                          </td>
                          <td className="mono" style={{ fontWeight: 700, color: isCur ? 'var(--accent)' : 'var(--text)' }}>
                            {rowOutputs[idx].display}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Engine Telemetry & Insight */}
              <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div
                  className="panel-box"
                  style={{
                    borderTop: `3px solid var(--${engineTelemetry.tone})`,
                    padding: '0.55rem 0.7rem',
                    flex: 1,
                  }}
                >
                  <div className="panel-box-title" style={{ color: `var(--${engineTelemetry.tone})`, fontSize: '0.79rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Layers size={14} /> WindowAgg Execution Path
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.76rem' }}>
                    <div>
                      <strong>Active Row:</strong>{' '}
                      <span className="mono">
                        id={SAMPLE_ROWS[selectedRow].id}, day={SAMPLE_ROWS[selectedRow].day}, amt=${SAMPLE_ROWS[selectedRow].amt}
                      </span>
                    </div>
                    {winFunc !== 'RANKING' && (
                      <div>
                        <strong>Frame Elements ({activeFrame.included.length}):</strong>{' '}
                        <span className="mono">
                          [
                          {activeFrame.included.length > 0
                            ? activeFrame.included.map((i) => `$${SAMPLE_ROWS[i].amt}`).join(', ')
                            : '∅'}
                          ]
                        </span>
                      </div>
                    )}
                    <div>
                      <strong>Data Structure:</strong> {engineTelemetry.algo}
                    </div>
                    <div>
                      <strong>Time Complexity:</strong>{' '}
                      <span className="mono">{engineTelemetry.complexity}</span>
                    </div>
                  </div>
                  <div
                    className={`lab-banner lab-banner--${engineTelemetry.tone === 'accent' ? 'ok' : engineTelemetry.tone}`}
                    style={{ marginTop: '0.5rem', padding: '0.45rem 0.6rem', fontSize: '0.74rem' }}
                  >
                    {engineTelemetry.note}
                  </div>
                </div>

                {winFunc === 'LAST_VALUE' && bounds === 'UNB_CUR' && (
                  <div className="lab-banner lab-banner--danger" style={{ padding: '0.45rem 0.6rem', fontSize: '0.74rem' }}>
                    <strong>Classic LAST_VALUE Trap:</strong> With the default{' '}
                    <code>UNBOUNDED PRECEDING AND CURRENT ROW</code> frame, <code>LAST_VALUE</code> returns the
                    current row (or last peer in <code>RANGE</code>), NOT the partition&apos;s final row! Use{' '}
                    <code>UNBOUNDED FOLLOWING</code> (or <code>FIRST_VALUE</code> with reversed order).
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          /* TAB 2: Bitemporal 2D Coordinate Grid & WITHOUT OVERLAPS */
          <>
            <div
              className="panel-box"
              style={{
                padding: '0.5rem 0.7rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  AS OF SYSTEM TIME:
                </span>
                {([2, 4] as (2 | 4)[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-pill ${sysQueryMonth === m ? 'active' : ''}`}
                    onClick={() => setSysQueryMonth(m)}
                  >
                    {MONTHS[m]} 15 (t_sys={m}.5)
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  VALID TIME:
                </span>
                {([1, 2, 5] as (1 | 2 | 5)[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-pill ${validQueryMonth === m ? 'active' : ''}`}
                    onClick={() => setValidQueryMonth(m)}
                  >
                    {MONTHS[m]} 15
                  </button>
                ))}
              </div>

              <button
                type="button"
                className={`step-btn ${testOverlap ? 'danger-active' : ''}`}
                onClick={() => setTestOverlap((v) => !v)}
              >
                {testOverlap ? <RotateCcw size={13} /> : <ShieldAlert size={13} />}
                {testOverlap ? 'Clear Conflict Insert' : 'Test Overlapping INSERT'}
              </button>
            </div>

            <div className="lab-grid-2" style={{ gap: '0.65rem', alignItems: 'stretch' }}>
              {/* 2D Bitemporal Plane SVG */}
              <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.65rem' }}>
                <svg
                  viewBox="0 0 420 225"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label="2D Bitemporal rectangle grid with Valid Time on X-axis and System Time on Y-axis"
                >
                  {/* Axes */}
                  <line x1="56" y1="185" x2="400" y2="185" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <line x1="56" y1="185" x2="56" y2="15" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <text x="228" y="216" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
                    Application / Valid Time (valid_at daterange) →
                  </text>
                  <text
                    x="16"
                    y="100"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="var(--text-secondary)"
                    transform="rotate(-90 16 100)"
                  >
                    System Time →
                  </text>

                  {/* Month X ticks (1..6 -> x = 70 + (m-1)*60) */}
                  {[1, 2, 3, 4, 5, 6].map((m) => {
                    const x = 70 + (m - 1) * 60;
                    return (
                      <g key={m}>
                        <line x1={x} y1="185" x2={x} y2="190" stroke="var(--text-muted)" />
                        <text x={x} y="201" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          {MONTHS[m]}
                        </text>
                      </g>
                    );
                  })}

                  {/* System Y ticks (1..7 -> y = 175 - (m-1)*24) */}
                  {[1, 3, 5, 7].map((m) => {
                    const y = 175 - (m - 1) * 24;
                    return (
                      <g key={m}>
                        <line x1="51" y1={y} x2="56" y2={y} stroke="var(--text-muted)" />
                        <text x="48" y={y + 3} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          {MONTHS[m]}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bitemporal Rectangles */}
                  {BITEMPORAL_TUPLES.map((t) => {
                    const x = 70 + (t.validFrom - 1) * 60;
                    const w = (t.validTo - t.validFrom) * 60;
                    const yTop = 175 - (t.sysTo - 1) * 24;
                    const yBot = 175 - (t.sysFrom - 1) * 24;
                    const h = yBot - yTop;
                    const isHit = activeBitemporalMatch?.id === t.id;
                    return (
                      <g key={t.id}>
                        <rect
                          x={x + 1}
                          y={yTop + 1}
                          width={w - 2}
                          height={h - 2}
                          rx="4"
                          fill={`var(--${t.tone}-soft)`}
                          stroke={`var(--${t.tone})`}
                          strokeWidth={isHit ? 2.5 : 1.3}
                          opacity={isHit ? 1 : 0.72}
                        />
                        {w < 80 ? (
                          <>
                            <text
                              x={x + w / 2}
                              y={yTop + h / 2 - 4}
                              textAnchor="middle"
                              fontSize="9.5"
                              fontWeight="700"
                              fontFamily="var(--font-mono)"
                              fill={`var(--${t.tone})`}
                            >
                              {t.id}:
                            </text>
                            <text
                              x={x + w / 2}
                              y={yTop + h / 2 + 10}
                              textAnchor="middle"
                              fontSize="9.5"
                              fontWeight="700"
                              fontFamily="var(--font-mono)"
                              fill={`var(--${t.tone})`}
                            >
                              {t.salary}
                            </text>
                          </>
                        ) : (
                          <text
                            x={x + w / 2}
                            y={yTop + h / 2 + 4}
                            textAnchor="middle"
                            fontSize="10.5"
                            fontWeight="700"
                            fontFamily="var(--font-mono)"
                            fill={`var(--${t.tone})`}
                          >
                            {t.id}: {t.salary}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Conflicting insert overlay */}
                  {testOverlap && (
                    <g>
                      <rect
                        x={70 + (2.5 - 1) * 60}
                        y={175 - (6.5 - 1) * 24}
                        width={90}
                        height={52}
                        rx="4"
                        fill="var(--danger-soft)"
                        stroke="var(--danger)"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                      <text
                        x={70 + (2.5 - 1) * 60 + 45}
                        y={175 - (6.5 - 1) * 24 + 29}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--danger)"
                      >
                        CONFLICT!
                      </text>
                    </g>
                  )}

                  {/* Crosshair for (validQueryMonth+0.5, sysQueryMonth+0.5) */}
                  {(() => {
                    const qx = 70 + (validQueryMonth + 0.5 - 1) * 60;
                    const qy = 175 - (sysQueryMonth + 0.5 - 1) * 24;
                    return (
                      <g>
                        <line x1={qx} y1="185" x2={qx} y2={qy} stroke="var(--danger)" strokeDasharray="3 3" strokeWidth="1.3" />
                        <line x1="56" y1={qy} x2={qx} y2={qy} stroke="var(--danger)" strokeDasharray="3 3" strokeWidth="1.3" />
                        <circle cx={qx} cy={qy} r="5" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
                      </g>
                    );
                  })()}
                </svg>
              </div>

              {/* Query Readout & Postgres 18 Temporal PK Feedback */}
              <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div className="panel-box" style={{ padding: '0.55rem 0.7rem', borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.79rem' }}>
                    Bitemporal Point-in-Time Readout
                  </div>
                  <div className="mono" style={{ fontSize: '0.72rem', background: 'var(--bg-code)', padding: '0.4rem 0.55rem', borderRadius: 5, marginBottom: '0.45rem' }}>
                    SELECT salary FROM emp_hist FOR SYSTEM_TIME AS OF &apos;{MONTHS[sysQueryMonth]} 15&apos; WHERE valid_at @&gt; &apos;{MONTHS[validQueryMonth]} 15&apos;::date;
                  </div>
                  {activeBitemporalMatch && (
                    <div className="lab-banner lab-banner--ok" style={{ padding: '0.45rem 0.6rem', fontSize: '0.75rem' }}>
                      <strong>Returned Tuple ({activeBitemporalMatch.id}):</strong>{' '}
                      <span className="mono">{activeBitemporalMatch.salary}</span> — {activeBitemporalMatch.note}. Notice how querying{' '}
                      <strong>Feb 15</strong> as of <strong>Feb 15</strong> gives <code>$100k</code> (pre-correction audit), while querying{' '}
                      <strong>Feb 15</strong> as of <strong>Apr 15</strong> gives <code>$110k</code> (corrected history)!
                    </div>
                  )}
                </div>

                {testOverlap ? (
                  <div className="lab-banner lab-banner--danger" style={{ padding: '0.5rem 0.65rem', fontSize: '0.75rem' }}>
                    <strong>PostgreSQL 18 Temporal PK Rejection (SQLSTATE 23P01):</strong> Inserting{' '}
                    <code>[Feb 15, Apr 01)</code> while <code>v2b</code> is active in <code>[Feb 01, Jun 01)</code> collides under{' '}
                    <code>PRIMARY KEY (emp_id, valid_at WITHOUT OVERLAPS)</code>. The GiST index atomically rejects the overlapping interval!
                  </div>
                ) : (
                  <div className="panel-box" style={{ padding: '0.5rem 0.65rem', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    <strong>Why Half-Open Bounds <code>[start, end)</code> Matter:</strong> <code>v2a</code> covers{' '}
                    <code>[Jan 01, Feb 01)</code> and <code>v2b</code> covers <code>[Feb 01, Jun 01)</code>. Because the upper bound is exclusive, they touch cleanly at <code>Feb 01</code> with zero overlap and zero 1-day gap.
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
