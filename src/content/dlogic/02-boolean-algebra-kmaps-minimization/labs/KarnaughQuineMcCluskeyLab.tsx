import { Fragment, useMemo, useState } from 'react';
import { Grid3x3, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type CellVal = 0 | 1 | 2; // 0 = 0, 1 = 1, 2 = X (don't-care)

interface Implicant {
  bits: number;
  mask: number; // 1 = don't-care dash at that bit
  minterms: number[];
}

const GRAY_ORDER = [0, 1, 3, 2]; // 00, 01, 11, 10
const VARS = ['A', 'B', 'C', 'D'];
const GROUP_COLORS = [
  'var(--accent)',
  'var(--ok)',
  'var(--purple)',
  'var(--warn)',
  'var(--teal)',
  'var(--danger)',
];
const GROUP_BG = [
  'var(--accent-soft)',
  'var(--ok-soft)',
  'var(--purple-soft)',
  'var(--warn-soft)',
  'var(--teal-soft)',
  'var(--danger-soft)',
];

function popcount(x: number): number {
  let c = 0;
  let v = x;
  while (v > 0) {
    c += v & 1;
    v >>= 1;
  }
  return c;
}

function implicantKey(imp: Implicant): string {
  return `${imp.bits}:${imp.mask}`;
}

function implicantToTerm(imp: Implicant): string {
  if (imp.mask === 0b1111) return '1';
  const parts: string[] = [];
  for (let i = 3; i >= 0; i--) {
    if ((imp.mask >> i) & 1) continue;
    const isOne = ((imp.bits >> i) & 1) === 1;
    const name = VARS[3 - i];
    parts.push(isOne ? name : `${name}'`);
  }
  return parts.join('');
}

function implicantLiteralCount(imp: Implicant): number {
  return 4 - popcount(imp.mask);
}

function implicantCovers(imp: Implicant, m: number): boolean {
  return ((m ^ imp.bits) & (~imp.mask & 0xf)) === 0;
}

function solveQuineMcCluskey(cells: CellVal[]) {
  const ones: number[] = [];
  const dcs: number[] = [];
  for (let i = 0; i < 16; i++) {
    if (cells[i] === 1) ones.push(i);
    else if (cells[i] === 2) dcs.push(i);
  }

  if (ones.length === 0) {
    return {
      ones,
      dcs,
      rounds: 0,
      primeImplicants: [] as Implicant[],
      essentialIdx: [] as number[],
      selectedIdx: [] as number[],
      sop: '0',
      nandForm: 'Tie output to GND (0)',
      rawLiterals: 0,
      minLiterals: 0,
    };
  }
  if (ones.length + dcs.length === 16) {
    const taut: Implicant = { bits: 0, mask: 0xf, minterms: [...ones, ...dcs] };
    return {
      ones,
      dcs,
      rounds: 4,
      primeImplicants: [taut],
      essentialIdx: [0],
      selectedIdx: [0],
      sop: '1',
      nandForm: 'Tie output to V_DD (1)',
      rawLiterals: ones.length * 4,
      minLiterals: 0,
    };
  }

  // Initial implicants = all 1s and Xs
  let current = new Map<string, Implicant>();
  for (const m of [...ones, ...dcs]) {
    const imp: Implicant = { bits: m, mask: 0, minterms: [m] };
    current.set(implicantKey(imp), imp);
  }

  const primes = new Map<string, Implicant>();
  let rounds = 0;

  while (current.size > 0) {
    const items = Array.from(current.values());
    const used = new Set<string>();
    const next = new Map<string, Implicant>();

    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        if (a.mask !== b.mask) continue;
        const diff = (a.bits ^ b.bits) & (~a.mask & 0xf);
        if (popcount(diff) === 1) {
          used.add(implicantKey(a));
          used.add(implicantKey(b));
          const mergedMask = a.mask | diff;
          const mergedBits = a.bits & ~diff;
          const mSet = Array.from(new Set([...a.minterms, ...b.minterms])).sort((x, y) => x - y);
          const merged: Implicant = { bits: mergedBits, mask: mergedMask, minterms: mSet };
          next.set(implicantKey(merged), merged);
        }
      }
    }

    for (const imp of items) {
      if (!used.has(implicantKey(imp))) {
        primes.set(implicantKey(imp), imp);
      }
    }
    if (next.size > 0) rounds++;
    current = next;
  }

  // Keep only prime implicants that cover at least one required 1-minterm
  const primeImplicants = Array.from(primes.values())
    .filter((pi) => ones.some((m) => implicantCovers(pi, m)))
    .sort((a, b) => implicantLiteralCount(a) - implicantLiteralCount(b) || a.bits - b.bits);

  // Essential Prime Implicants
  const essentialSet = new Set<number>();
  for (const m of ones) {
    const covering = primeImplicants
      .map((pi, idx) => (implicantCovers(pi, m) ? idx : -1))
      .filter((idx) => idx >= 0);
    if (covering.length === 1) essentialSet.add(covering[0]);
  }

  const covered = new Set<number>();
  for (const idx of essentialSet) {
    for (const m of ones) {
      if (implicantCovers(primeImplicants[idx], m)) covered.add(m);
    }
  }

  const remainingMinterms = ones.filter((m) => !covered.has(m));
  let bestExtra: number[] = [];

  if (remainingMinterms.length > 0) {
    const candidates = primeImplicants
      .map((_, idx) => idx)
      .filter((idx) => !essentialSet.has(idx) && remainingMinterms.some((m) => implicantCovers(primeImplicants[idx], m)));

    // Exact branch-and-bound for minimum term count, tie-break by literal count
    let bestTermCount = Infinity;
    let bestLitCount = Infinity;

    const search = (uncovered: number[], chosen: number[], startPos: number) => {
      if (uncovered.length === 0) {
        const litCount = chosen.reduce((acc, idx) => acc + implicantLiteralCount(primeImplicants[idx]), 0);
        if (chosen.length < bestTermCount || (chosen.length === bestTermCount && litCount < bestLitCount)) {
          bestTermCount = chosen.length;
          bestLitCount = litCount;
          bestExtra = [...chosen];
        }
        return;
      }
      if (chosen.length >= bestTermCount) return;

      // Pick the first uncovered minterm to reduce branching
      const target = uncovered[0];
      for (let pos = startPos; pos < candidates.length; pos++) {
        const idx = candidates[pos];
        if (!implicantCovers(primeImplicants[idx], target)) continue;
        const nextUncov = uncovered.filter((m) => !implicantCovers(primeImplicants[idx], m));
        chosen.push(idx);
        search(nextUncov, chosen, pos + 1);
        chosen.pop();
      }
    };

    // Simple fallback greedy if candidate set is unusually large (e.g., 4-var checkerboard is tiny <=8)
    if (candidates.length <= 14) {
      search(remainingMinterms, [], 0);
    } else {
      const uncov = new Set(remainingMinterms);
      while (uncov.size > 0) {
        let bestIdx = candidates[0];
        let bestGain = -1;
        for (const idx of candidates) {
          if (bestExtra.includes(idx)) continue;
          const gain = Array.from(uncov).filter((m) => implicantCovers(primeImplicants[idx], m)).length;
          if (gain > bestGain) {
            bestGain = gain;
            bestIdx = idx;
          }
        }
        bestExtra.push(bestIdx);
        for (const m of Array.from(uncov)) {
          if (implicantCovers(primeImplicants[bestIdx], m)) uncov.delete(m);
        }
      }
    }
  }

  const selectedIdx = [...Array.from(essentialSet), ...bestExtra].sort((a, b) => a - b);
  const terms = selectedIdx.map((idx) => implicantToTerm(primeImplicants[idx]));
  const minLiterals = selectedIdx.reduce((s, idx) => s + implicantLiteralCount(primeImplicants[idx]), 0);
  const nandForm =
    terms.length === 1
      ? terms[0]
      : `NAND(${terms.map((t) => (t.length <= 2 && !t.includes("'") ? t : `(${t})'`)).join(', ')})`;

  return {
    ones,
    dcs,
    rounds,
    primeImplicants,
    essentialIdx: Array.from(essentialSet).sort((a, b) => a - b),
    selectedIdx,
    sop: terms.join(' + '),
    nandForm,
    rawLiterals: ones.length * 4,
    minLiterals,
  };
}

function makeCells(ones: number[], dcs: number[] = []): CellVal[] {
  const arr: CellVal[] = Array(16).fill(0);
  for (const m of ones) arr[m] = 1;
  for (const d of dcs) arr[d] = 2;
  return arr;
}

const PRESETS: Array<{ label: string; cells: () => CellVal[]; note: string }> = [
  {
    label: 'Wrap + Don\'t-Care',
    cells: () => makeCells([0, 2, 5, 7, 8, 10], [13, 15]),
    note: 'Classic 4-var wrap-around corners plus don\'t-cares collapsing to two tiny terms!',
  },
  {
    label: 'BCD ≥ 5 Detector',
    cells: () => makeCells([5, 6, 7, 8, 9], [10, 11, 12, 13, 14, 15]),
    note: 'BCD codes 10–15 never occur, so marking them X slashes the expression dramatically.',
  },
  {
    label: 'Static-1 Hazard Case',
    cells: () => makeCells([3, 7, 12, 13, 14, 15]),
    note: 'Compare the minimal SOP with the Prime Implicant table: notice the uncovered adjacent pair!',
  },
  {
    label: 'XOR Parity (Hard)',
    cells: () => makeCells([1, 2, 4, 7, 8, 11, 13, 14]),
    note: '4-input odd parity: checkerboard K-Map with zero grouping possible (8 unmergeable PIs).',
  },
];

export function KarnaughQuineMcCluskeyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [cells, setCells] = useState<CellVal[]>(() => makeCells([0, 2, 5, 7, 8, 10], [13, 15]));
  const [activeGroup, setActiveGroup] = useState<number | null>(null);

  const solved = useMemo(() => solveQuineMcCluskey(cells), [cells]);

  const cycleCell = (minterm: number) => {
    setActiveGroup(null);
    setCells((prev) => {
      const next = [...prev] as CellVal[];
      next[minterm] = ((prev[minterm] + 1) % 3) as CellVal;
      return next;
    });
  };

  const transitionStyle = reducedMotion ? 'none' : 'all 0.14s ease';

  return (
    <CustomLab
      title="4-Variable Karnaugh Map & Quine–McCluskey Minimizer"
      badge="Live Solver"
      actions={
        <>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className="step-btn"
              onClick={() => {
                setActiveGroup(null);
                setCells(p.cells());
              }}
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setActiveGroup(null);
              setCells(Array(16).fill(0) as CellVal[]);
            }}
          >
            <RotateCcw size={13} /> Clear
          </button>
        </>
      }
    >
      <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.86rem' }}>
        <div>
          <Sparkles size={14} style={{ marginRight: 6, verticalAlign: 'middle', color: 'var(--ok)' }} />
          <strong>Minimized SOP:</strong>{' '}
          <span className="mono" style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent)' }}>
            F(A,B,C,D) = {solved.sop}
          </span>
        </div>
        <div className="mono" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
          Literals: <strong>{solved.rawLiterals}</strong> → <strong style={{ color: 'var(--ok)' }}>{solved.minLiterals}</strong>{' '}
          ({solved.rawLiterals > 0 ? Math.round((1 - solved.minLiterals / solved.rawLiterals) * 100) : 0}% saved)
        </div>
      </div>

      <div className="lab-grid-2">
        {/* K-Map Grid */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">
            <Grid3x3 size={12} style={{ marginRight: 5, verticalAlign: 'middle' }} />
            Clickable Gray-Ordered K-Map (click cell: 0 → 1 → X)
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '56px repeat(4, minmax(0, 1fr))',
              gap: '0.35rem',
              alignItems: 'center',
              marginTop: '0.4rem',
            }}
          >
            <div className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textAlign: 'center' }}>
              AB \ CD
            </div>
            {GRAY_ORDER.map((cd) => (
              <div
                key={`hdr-${cd}`}
                className="mono"
                style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', textAlign: 'center' }}
              >
                {cd.toString(2).padStart(2, '0')}
              </div>
            ))}

            {GRAY_ORDER.map((ab) => (
              <Fragment key={`krow-${ab}`}>
                <div
                  key={`row-${ab}`}
                  className="mono"
                  style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--purple)', textAlign: 'center' }}
                >
                  {ab.toString(2).padStart(2, '0')}
                </div>
                {GRAY_ORDER.map((cd) => {
                  const m = (ab << 2) | cd;
                  const val = cells[m];
                  // Check which selected implicants cover m
                  const coverColors: string[] = [];
                  let matchedActive = false;
                  solved.selectedIdx.forEach((piIdx, sOrder) => {
                    if (implicantCovers(solved.primeImplicants[piIdx], m)) {
                      coverColors.push(GROUP_COLORS[sOrder % GROUP_COLORS.length]);
                      if (activeGroup === piIdx) matchedActive = true;
                    }
                  });
                  const isActivePi =
                    activeGroup !== null &&
                    solved.primeImplicants[activeGroup] &&
                    implicantCovers(solved.primeImplicants[activeGroup], m);
                  const activeOrder = activeGroup !== null ? solved.selectedIdx.indexOf(activeGroup) : -1;
                  const bg = isActivePi
                    ? GROUP_BG[(activeOrder >= 0 ? activeOrder : 0) % GROUP_BG.length]
                    : val === 1
                    ? 'var(--accent-soft)'
                    : val === 2
                    ? 'var(--warn-soft)'
                    : 'var(--bg-subtle)';
                  const border = isActivePi || matchedActive
                    ? `2.5px solid ${GROUP_COLORS[(activeOrder >= 0 ? activeOrder : 0) % GROUP_COLORS.length]}`
                    : val === 1
                    ? '1.5px solid var(--accent-border)'
                    : val === 2
                    ? '1.5px dashed var(--warn)'
                    : '1px solid var(--border)';
                  return (
                    <button
                      key={`cell-${m}`}
                      type="button"
                      onClick={() => cycleCell(m)}
                      style={{
                        position: 'relative',
                        height: 60,
                        borderRadius: 8,
                        border,
                        background: bg,
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: transitionStyle,
                      }}
                    >
                      <span
                        className="mono"
                        style={{ position: 'absolute', top: 4, left: 6, fontSize: '0.62rem', color: 'var(--text-faint)' }}
                      >
                        m{m}
                      </span>
                      <span
                        className="mono"
                        style={{
                          fontSize: '1.22rem',
                          fontWeight: 800,
                          color: val === 1 ? 'var(--accent)' : val === 2 ? 'var(--warn)' : 'var(--text-faint)',
                        }}
                      >
                        {val === 2 ? 'X' : val}
                      </span>
                      {coverColors.length > 0 && (
                        <div style={{ display: 'flex', gap: 3, marginTop: 2 }}>
                          {coverColors.slice(0, 4).map((c, idx) => (
                            <span
                              key={idx}
                              style={{ width: 7, height: 7, borderRadius: '50%', background: c }}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </Fragment>
            ))}
          </div>
          <div style={{ marginTop: '0.55rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Colored dots inside each cell show which selected Prime Implicant covers it. Hover or click any term on the
            right to spotlight its wrap-around K-Map group!
          </div>
        </div>

        {/* QM Prime Implicants Table */}
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title">
            Quine–McCluskey Prime Implicants ({solved.primeImplicants.length} found in {solved.rounds} merge rounds)
          </div>
          {solved.primeImplicants.length === 0 ? (
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Click K-Map cells to place at least one <code>1</code> minterm.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: 245, overflowY: 'auto' }}>
              {solved.primeImplicants.map((pi, idx) => {
                const isSelected = solved.selectedIdx.includes(idx);
                const isEssential = solved.essentialIdx.includes(idx);
                const order = solved.selectedIdx.indexOf(idx);
                const color = order >= 0 ? GROUP_COLORS[order % GROUP_COLORS.length] : 'var(--text-muted)';
                const isFocused = activeGroup === idx;
                return (
                  <button
                    key={implicantKey(pi)}
                    type="button"
                    onMouseEnter={() => setActiveGroup(idx)}
                    onMouseLeave={() => setActiveGroup(null)}
                    onClick={() => setActiveGroup((cur) => (cur === idx ? null : idx))}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      padding: '0.45rem 0.65rem',
                      borderRadius: 6,
                      border: `1.5px solid ${isFocused ? color : isSelected ? 'var(--border-strong)' : 'var(--border)'}`,
                      background: isFocused ? 'var(--bg-subtle)' : 'var(--bg-elevated)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          background: isSelected ? color : 'transparent',
                          border: `2px solid ${isSelected ? color : 'var(--border-strong)'}`,
                          flexShrink: 0,
                        }}
                      />
                      <span className="mono" style={{ fontWeight: 700, fontSize: '0.88rem', color: isSelected ? color : 'var(--text-secondary)' }}>
                        {implicantToTerm(pi)}
                      </span>
                      <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-faint)' }}>
                        ({pi.minterms.join(',')})
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.3rem', flexShrink: 0 }}>
                      {isEssential && (
                        <span className="status-pill status-pill--ready" style={{ fontSize: '0.67rem' }}>
                          EPI
                        </span>
                      )}
                      {isSelected && !isEssential && (
                        <span className="status-pill status-pill--pilot" style={{ fontSize: '0.67rem' }}>
                          Cover
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.55rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            <div>
              <strong>Minterms (Σm):</strong>{' '}
              <span className="mono">{solved.ones.length ? solved.ones.join(', ') : 'none'}</span>
            </div>
            <div>
              <strong>Don&apos;t-Cares (Σd):</strong>{' '}
              <span className="mono">{solved.dcs.length ? solved.dcs.join(', ') : 'none'}</span>
            </div>
            <div style={{ marginTop: '0.25rem' }}>
              <strong>2-Level NAND form:</strong>{' '}
              <span className="mono" style={{ color: 'var(--purple)' }}>{solved.nandForm}</span>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
