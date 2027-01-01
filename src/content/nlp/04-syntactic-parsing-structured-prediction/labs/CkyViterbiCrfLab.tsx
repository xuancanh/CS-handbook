import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, GitBranch, RotateCcw, Tags } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

const CKY_WORDS = ['she', 'eats', 'fish', 'with', 'forks'];

interface CkyCellEntry {
  sym: string;
  rule: string;
}

interface CkyStep {
  len: number;
  i: number;
  j: number;
  k: number | null;
  added: CkyCellEntry[];
  note: string;
}

function buildCkyTrace(): { finalChart: Record<string, CkyCellEntry[]>; steps: CkyStep[] } {
  const n = CKY_WORDS.length;
  const chart: Record<string, CkyCellEntry[]> = {};
  const steps: CkyStep[] = [];
  const key = (i: number, j: number) => `${i},${j}`;

  const LEX: Record<string, string[]> = {
    she: ['NP'],
    eats: ['V'],
    fish: ['NP'],
    with: ['P'],
    forks: ['NP'],
  };

  const BINARY: [string, string, string][] = [
    ['S', 'NP', 'VP'],
    ['VP', 'V', 'NP'],
    ['VP', 'VP', 'PP'],
    ['NP', 'NP', 'PP'],
    ['PP', 'P', 'NP'],
  ];

  // Length 1: diagonals
  for (let i = 0; i < n; i++) {
    const w = CKY_WORDS[i];
    const entries = (LEX[w] ?? []).map((sym) => ({ sym, rule: `${sym} → "${w}"` }));
    chart[key(i, i + 1)] = entries;
    steps.push({
      len: 1,
      i,
      j: i + 1,
      k: null,
      added: entries,
      note: `Span [${i},${i + 1}] "${w}": lexical lookup adds ${entries.map((e) => e.sym).join(', ')}.`,
    });
  }

  // Length 2..n
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len;
      const cellEntries: CkyCellEntry[] = [];
      const seenSym = new Set<string>();
      let usedK: number | null = null;

      for (let k = i + 1; k < j; k++) {
        const left = chart[key(i, k)] ?? [];
        const right = chart[key(k, j)] ?? [];
        for (const [lhs, b, c] of BINARY) {
          if (left.some((e) => e.sym === b) && right.some((e) => e.sym === c)) {
            const rule = `${lhs} → ${b}[${i},${k}] ${c}[${k},${j}]`;
            cellEntries.push({ sym: lhs, rule });
            seenSym.add(lhs);
            usedK = k;
          }
        }
      }
      chart[key(i, j)] = cellEntries;
      steps.push({
        len,
        i,
        j,
        k: usedK,
        added: cellEntries,
        note:
          cellEntries.length > 0
            ? `Span [${i},${j}] "${CKY_WORDS.slice(i, j).join(' ')}": matched ${Array.from(seenSym).join(', ')} (${cellEntries.length} derivation${cellEntries.length > 1 ? 's' : ''}).`
            : `Span [${i},${j}] "${CKY_WORDS.slice(i, j).join(' ')}": no binary rule matches.`,
      });
    }
  }

  return { finalChart: chart, steps };
}

const TAGS = ['NOUN', 'VERB', 'PREP'] as const;
type Tag = (typeof TAGS)[number];

const SENTENCE_CRF = ['time', 'flies', 'like', 'arrows'];

export function CkyViterbiCrfLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<'cky' | 'crf'>('cky');
  const [ckyStepIdx, setCkyStepIdx] = useState<number>(14); // final cell (0,5)
  const [timeVerbBias, setTimeVerbBias] = useState<number>(0.4); // emission logit for time=VERB
  const [nvTransBonus, setNvTransBonus] = useState<number>(1.8); // transition NOUN -> VERB
  const [crfCol, setCrfCol] = useState<number>(3);
  const stageRef = useRef<HTMLDivElement>(null);

  const cky = useMemo(() => buildCkyTrace(), []);
  const activeCkyStep = cky.steps[ckyStepIdx] ?? cky.steps[cky.steps.length - 1];

  // Build visible cells up to ckyStepIdx
  const visibleChart = useMemo(() => {
    const out: Record<string, CkyCellEntry[]> = {};
    for (let idx = 0; idx <= ckyStepIdx; idx++) {
      const s = cky.steps[idx];
      if (!s) continue;
      out[`${s.i},${s.j}`] = s.added;
    }
    return out;
  }, [cky.steps, ckyStepIdx]);

  // Viterbi / Linear-Chain CRF score computation over 4 words x 3 tags
  const crfResult = useMemo(() => {
    const emit: Record<string, Record<Tag, number>> = {
      time: { NOUN: 2.1, VERB: timeVerbBias, PREP: -3.0 },
      flies: { NOUN: 1.2, VERB: 1.9, PREP: -3.0 },
      like: { NOUN: -1.5, VERB: 1.1, PREP: 2.0 },
      arrows: { NOUN: 2.5, VERB: -1.0, PREP: -3.0 },
    };

    const trans: Record<Tag, Record<Tag, number>> = {
      NOUN: { NOUN: 0.3, VERB: nvTransBonus, PREP: 0.6 },
      VERB: { NOUN: 1.1, VERB: -0.8, PREP: 1.4 },
      PREP: { NOUN: 2.1, VERB: -1.5, PREP: -2.0 },
    };

    const startScore: Record<Tag, number> = { NOUN: 1.2, VERB: 0.3, PREP: -1.5 };

    const dp: Record<Tag, number>[] = [];
    const bp: Record<Tag, Tag | null>[] = [];

    for (let t = 0; t < SENTENCE_CRF.length; t++) {
      const w = SENTENCE_CRF[t];
      const curDp = {} as Record<Tag, number>;
      const curBp = {} as Record<Tag, Tag | null>;

      for (const s of TAGS) {
        if (t === 0) {
          curDp[s] = startScore[s] + emit[w][s];
          curBp[s] = null;
        } else {
          let bestVal = -Infinity;
          let bestPrev: Tag = 'NOUN';
          for (const prev of TAGS) {
            const cand = dp[t - 1][prev] + trans[prev][s] + emit[w][s];
            if (cand > bestVal) {
              bestVal = cand;
              bestPrev = prev;
            }
          }
          curDp[s] = bestVal;
          curBp[s] = bestPrev;
        }
      }
      dp.push(curDp);
      bp.push(curBp);
    }

    // Backtrack
    const lastDp = dp[SENTENCE_CRF.length - 1];
    let bestLast: Tag = 'NOUN';
    for (const s of TAGS) {
      if (lastDp[s] > lastDp[bestLast]) bestLast = s;
    }
    const path: Tag[] = new Array(SENTENCE_CRF.length);
    let curr: Tag | null = bestLast;
    for (let t = SENTENCE_CRF.length - 1; t >= 0; t--) {
      path[t] = curr!;
      curr = bp[t][curr!];
    }

    // Compute exact global log Z(x) via Forward log-sum-exp
    let alpha: Record<Tag, number> = {
      NOUN: startScore.NOUN + emit[SENTENCE_CRF[0]].NOUN,
      VERB: startScore.VERB + emit[SENTENCE_CRF[0]].VERB,
      PREP: startScore.PREP + emit[SENTENCE_CRF[0]].PREP,
    };
    for (let t = 1; t < SENTENCE_CRF.length; t++) {
      const w = SENTENCE_CRF[t];
      const nextAlpha = {} as Record<Tag, number>;
      for (const s of TAGS) {
        const vals = TAGS.map((prev) => alpha[prev] + trans[prev][s] + emit[w][s]);
        const m = Math.max(...vals);
        nextAlpha[s] = m + Math.log(vals.reduce((acc, v) => acc + Math.exp(v - m), 0));
      }
      alpha = nextAlpha;
    }
    const maxA = Math.max(alpha.NOUN, alpha.VERB, alpha.PREP);
    const logZ =
      maxA +
      Math.log(
        Math.exp(alpha.NOUN - maxA) + Math.exp(alpha.VERB - maxA) + Math.exp(alpha.PREP - maxA)
      );
    const bestScore = lastDp[bestLast];
    const crfProb = Math.exp(bestScore - logZ);

    return { dp, bp, path, bestScore, logZ, crfProb };
  }, [timeVerbBias, nvTransBonus]);

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.78, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
  }, [mode, ckyStepIdx, crfCol, reducedMotion]);

  return (
    <CustomLab
      title="CKY Chart Parsing & Viterbi / Linear-Chain CRF Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${mode === 'cky' ? 'active' : ''}`}
            onClick={() => setMode('cky')}
          >
            <GitBranch size={13} /> CKY Constituency Chart
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'crf' ? 'active' : ''}`}
            onClick={() => setMode('crf')}
          >
            <Tags size={13} /> Viterbi &amp; Linear-Chain CRF
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setCkyStepIdx(cky.steps.length - 1);
              setTimeVerbBias(0.4);
              setNvTransBonus(1.8);
              setCrfCol(3);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      <div ref={stageRef}>
        {mode === 'cky' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="lab-banner">
              <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{activeCkyStep.note}</div>
              <div className="prim-controls">
                <button
                  type="button"
                  className="step-btn"
                  disabled={ckyStepIdx === 0}
                  onClick={() => setCkyStepIdx((s) => Math.max(0, s - 1))}
                >
                  <ChevronLeft size={13} /> Prev
                </button>
                <span className="slide-counter">
                  {ckyStepIdx + 1} / {cky.steps.length}
                </span>
                <button
                  type="button"
                  className="step-btn primary"
                  disabled={ckyStepIdx === cky.steps.length - 1}
                  onClick={() => setCkyStepIdx((s) => Math.min(cky.steps.length - 1, s + 1))}
                >
                  Next Cell <ChevronRight size={13} />
                </button>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="data-table" style={{ fontSize: '0.75rem', width: '100%' }}>
                <thead>
                  <tr>
                    <th>i \ j</th>
                    {[1, 2, 3, 4, 5].map((j) => (
                      <th key={j}>
                        j={j} ({CKY_WORDS[j - 1]})
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <tr key={i}>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        i={i} ({CKY_WORDS[i]})
                      </td>
                      {[1, 2, 3, 4, 5].map((j) => {
                        if (j <= i) {
                          return (
                            <td key={j} style={{ background: 'var(--bg-subtle)', color: 'var(--text-faint)' }}>
                              —
                            </td>
                          );
                        }
                        const entries = visibleChart[`${i},${j}`];
                        const isActive = activeCkyStep.i === i && activeCkyStep.j === j;
                        const syms = entries ? Array.from(new Set(entries.map((e) => e.sym))) : [];
                        return (
                          <td
                            key={j}
                            style={{
                              background: isActive
                                ? 'var(--accent-soft)'
                                : entries && entries.length > 0
                                  ? 'var(--ok-soft)'
                                  : 'var(--bg-elevated)',
                              border: isActive ? '2px solid var(--accent)' : undefined,
                            }}
                          >
                            {entries === undefined ? (
                              <span style={{ color: 'var(--text-faint)' }}>…</span>
                            ) : syms.length === 0 ? (
                              <span style={{ color: 'var(--text-faint)' }}>∅</span>
                            ) : (
                              <div>
                                <strong className="mono" style={{ color: 'var(--ok)' }}>
                                  {syms.join(', ')}
                                </strong>
                                {entries.length > 1 && i === 0 && j === 5 && (
                                  <div style={{ fontSize: '0.69rem', color: 'var(--purple)' }}>
                                    2 parses! (PP-attach)
                                  </div>
                                )}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {activeCkyStep.added.length > 0 && (
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                <div className="panel-box-title">Rules Triggered in Active Cell [{activeCkyStep.i}, {activeCkyStep.j}]</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {activeCkyStep.added.map((e, idx) => (
                    <span
                      key={idx}
                      className="mono"
                      style={{
                        fontSize: '0.75rem',
                        padding: '0.18rem 0.45rem',
                        borderRadius: 'var(--radius-xs)',
                        background: 'var(--purple-soft)',
                        border: '1px solid var(--purple-border)',
                        color: 'var(--purple)',
                      }}
                    >
                      {e.rule}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Emission Potential: &ldquo;time&rdquo; as VERB</div>
                <label className="slider-control">
                  <span>
                    ψ_emit(VERB, &ldquo;time&rdquo;) = <strong className="mono">{timeVerbBias.toFixed(1)}</strong>{' '}
                    (vs. NOUN = 2.1)
                  </span>
                  <input
                    type="range"
                    min={-1.0}
                    max={3.5}
                    step={0.1}
                    value={timeVerbBias}
                    onChange={(e) => setTimeVerbBias(Number(e.target.value))}
                  />
                </label>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Transition Potential: NOUN → VERB</div>
                <label className="slider-control">
                  <span>
                    ψ_trans(NOUN → VERB) = <strong className="mono">{nvTransBonus.toFixed(1)}</strong>
                  </span>
                  <input
                    type="range"
                    min={-1.0}
                    max={3.0}
                    step={0.1}
                    value={nvTransBonus}
                    onChange={(e) => setNvTransBonus(Number(e.target.value))}
                  />
                </label>
              </div>
            </div>

            <div className="lab-banner lab-banner--ok">
              <div style={{ fontSize: '0.82rem', fontWeight: 650 }}>
                Optimal Viterbi Path:{' '}
                <span className="mono" style={{ color: 'var(--accent)' }}>
                  {SENTENCE_CRF.map((w, idx) => `${w}/${crfResult.path[idx]}`).join('  ')}
                </span>
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                Score = {crfResult.bestScore.toFixed(2)} | log Z(x) = {crfResult.logZ.toFixed(2)} | P_CRF(y*|x) ={' '}
                {(crfResult.crfProb * 100).toFixed(1)}%
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Viterbi Trellis Scores δ_t(s) &amp; Backpointers</div>
              <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.5rem' }}>
                {SENTENCE_CRF.map((w, idx) => (
                  <button
                    key={w}
                    type="button"
                    className={`step-pill ${crfCol === idx ? 'active' : ''}`}
                    onClick={() => setCrfCol(idx)}
                  >
                    t={idx + 1}: &ldquo;{w}&rdquo;
                  </button>
                ))}
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table" style={{ fontSize: '0.76rem', width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Tag s</th>
                      {SENTENCE_CRF.map((w, t) => (
                        <th key={w} style={{ color: crfCol === t ? 'var(--accent)' : undefined }}>
                          t={t + 1}: {w}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TAGS.map((tag) => (
                      <tr key={tag}>
                        <td className="mono" style={{ fontWeight: 700 }}>
                          {tag}
                        </td>
                        {SENTENCE_CRF.map((_, t) => {
                          const isWin = crfResult.path[t] === tag;
                          const bpPrev = crfResult.bp[t][tag];
                          return (
                            <td
                              key={t}
                              style={{
                                background: isWin ? 'var(--ok-soft)' : undefined,
                                border: crfCol === t && isWin ? '2px solid var(--ok)' : undefined,
                              }}
                            >
                              <div className="mono" style={{ fontWeight: isWin ? 700 : 500 }}>
                                {crfResult.dp[t][tag].toFixed(2)}
                              </div>
                              {bpPrev && (
                                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                                  ← {bpPrev}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
