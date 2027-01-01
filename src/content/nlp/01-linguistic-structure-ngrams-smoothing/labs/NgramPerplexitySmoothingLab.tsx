import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { RotateCcw, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type SmoothingMethod = 'mle' | 'laplace' | 'good_turing' | 'kneser_ney';

interface CorpusPreset {
  id: string;
  label: string;
  sentences: string[];
  testSentence: string;
  note: string;
}

const PRESETS: CorpusPreset[] = [
  {
    id: 'francisco',
    label: 'San Francisco vs. Glasses (Continuation Bias)',
    sentences: [
      '<s> i like reading books </s>',
      '<s> i like reading news </s>',
      '<s> she likes reading articles </s>',
      '<s> he needs reading glasses </s>',
      '<s> we visited san francisco </s>',
      '<s> they flew to san francisco </s>',
      '<s> sunny weather in san francisco </s>',
      '<s> traffic inside san francisco </s>',
      '<s> restaurants across san francisco </s>',
      '<s> bridges near san francisco </s>',
      '<s> i bought new glasses </s>',
      '<s> she cleaned her glasses </s>',
      '<s> he broke his glasses </s>',
    ],
    testSentence: '<s> i like reading francisco </s>',
    note: '"francisco" occurs 6x (only after "san"), while "glasses" occurs 4x across 4 distinct left contexts ("reading", "new", "her", "his"). Watch Kneser-Ney penalize "francisco" on unseen contexts!',
  },
  {
    id: 'nlp_mini',
    label: 'Mini NLP Corpus (Unseen Bigram Trap)',
    sentences: [
      '<s> i love natural language </s>',
      '<s> i love statistical models </s>',
      '<s> natural language processing is fun </s>',
      '<s> statistical models need smoothing </s>',
      '<s> language models predict words </s>',
    ],
    testSentence: '<s> i love processing words </s>',
    note: 'The bigram ("love", "processing") and ("processing", "words") never appeared in training. MLE crashes to P = 0 (Perplexity = infinity).',
  },
];

interface BigramStats {
  vocab: string[];
  vocabSize: number;
  unigramCounts: Map<string, number>;
  bigramCounts: Map<string, number>;
  totalTokens: number;
  totalBigrams: number;
  /** Number of distinct left contexts w_{i-1} that precede w: N_{1+}(• w) */
  continuationLeft: Map<string, number>;
  /** Number of distinct right contexts w_i that follow w_{i-1}: N_{1+}(w_{i-1} •) */
  continuationRight: Map<string, number>;
  totalUniqueBigrams: number;
  /** Frequency-of-frequency N_c for bigrams */
  freqOfFreq: Map<number, number>;
}

function buildStats(sentences: string[]): BigramStats {
  const unigramCounts = new Map<string, number>();
  const bigramCounts = new Map<string, number>();
  const leftContexts = new Map<string, Set<string>>();
  const rightContexts = new Map<string, Set<string>>();
  const vocabSet = new Set<string>();
  let totalTokens = 0;
  let totalBigrams = 0;

  for (const s of sentences) {
    const toks = s.trim().split(/\s+/);
    for (let i = 0; i < toks.length; i++) {
      const w = toks[i];
      vocabSet.add(w);
      unigramCounts.set(w, (unigramCounts.get(w) ?? 0) + 1);
      totalTokens++;
      if (i > 0) {
        const prev = toks[i - 1];
        const key = `${prev}\t${w}`;
        bigramCounts.set(key, (bigramCounts.get(key) ?? 0) + 1);
        totalBigrams++;
        if (!leftContexts.has(w)) leftContexts.set(w, new Set());
        leftContexts.get(w)!.add(prev);
        if (!rightContexts.has(prev)) rightContexts.set(prev, new Set());
        rightContexts.get(prev)!.add(w);
      }
    }
  }

  const continuationLeft = new Map<string, number>();
  const continuationRight = new Map<string, number>();
  for (const [w, set] of leftContexts.entries()) {
    continuationLeft.set(w, set.size);
  }
  for (const [prev, set] of rightContexts.entries()) {
    continuationRight.set(prev, set.size);
  }

  const freqOfFreq = new Map<number, number>();
  for (const c of bigramCounts.values()) {
    freqOfFreq.set(c, (freqOfFreq.get(c) ?? 0) + 1);
  }

  const vocab = Array.from(vocabSet).sort();
  return {
    vocab,
    vocabSize: vocab.length,
    unigramCounts,
    bigramCounts,
    totalTokens,
    totalBigrams,
    continuationLeft,
    continuationRight,
    totalUniqueBigrams: bigramCounts.size,
    freqOfFreq,
  };
}

function bigramProb(
  prev: string,
  curr: string,
  stats: BigramStats,
  method: SmoothingMethod,
  alpha: number,
  discount: number
): { prob: number; detail: string } {
  const cPrevCurr = stats.bigramCounts.get(`${prev}\t${curr}`) ?? 0;
  const cPrev = stats.unigramCounts.get(prev) ?? 0;
  const V = stats.vocabSize;

  if (method === 'mle') {
    if (cPrev === 0 || cPrevCurr === 0) {
      return { prob: 0, detail: `c(${prev}, ${curr}) = ${cPrevCurr} -> P = 0 (unseen)` };
    }
    const p = cPrevCurr / cPrev;
    return { prob: p, detail: `${cPrevCurr} / ${cPrev} = ${p.toFixed(4)}` };
  }

  if (method === 'laplace') {
    const p = (cPrevCurr + alpha) / (cPrev + alpha * V);
    return {
      prob: p,
      detail: `(${cPrevCurr} + ${alpha.toFixed(2)}) / (${cPrev} + ${(alpha * V).toFixed(1)}) = ${p.toFixed(4)}`,
    };
  }

  if (method === 'good_turing') {
    const n1 = stats.freqOfFreq.get(1) ?? 1;
    const totalPossibleUnseen = Math.max(1, V * V - stats.totalUniqueBigrams);
    if (cPrevCurr === 0) {
      const pUnseen = (n1 / Math.max(1, stats.totalBigrams)) / totalPossibleUnseen;
      const clamped = Math.max(pUnseen, 1e-5);
      return {
        prob: clamped,
        detail: `Unseen mass N1/N = ${n1}/${stats.totalBigrams} split over ${totalPossibleUnseen} pairs -> ${clamped.toFixed(5)}`,
      };
    }
    const nc = stats.freqOfFreq.get(cPrevCurr) ?? 1;
    const ncPlus1 = stats.freqOfFreq.get(cPrevCurr + 1) ?? 0;
    const cStar = ncPlus1 > 0 ? ((cPrevCurr + 1) * ncPlus1) / nc : Math.max(0.25, cPrevCurr - 0.5);
    const p = Math.min(0.99, cStar / Math.max(1, cPrev));
    return {
      prob: p,
      detail: `c* = ${cStar.toFixed(2)} (raw ${cPrevCurr}), P ≈ ${p.toFixed(4)}`,
    };
  }

  // Interpolated Kneser-Ney
  const pCont =
    (stats.continuationLeft.get(curr) ?? 0.5) / Math.max(1, stats.totalUniqueBigrams);
  if (cPrev === 0) {
    return { prob: pCont, detail: `Unseen history -> P_cont(${curr}) = ${pCont.toFixed(4)}` };
  }
  const nRight = stats.continuationRight.get(prev) ?? 1;
  const lambda = (discount / cPrev) * nRight;
  const firstTerm = Math.max(cPrevCurr - discount, 0) / cPrev;
  const p = firstTerm + lambda * pCont;
  return {
    prob: p,
    detail: `max(${cPrevCurr}-${discount.toFixed(2)}, 0)/${cPrev} + λ(${lambda.toFixed(3)})·P_cont(${pCont.toFixed(4)})`,
  };
}

export function NgramPerplexitySmoothingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<string>('francisco');
  const [method, setMethod] = useState<SmoothingMethod>('kneser_ney');
  const [alpha, setAlpha] = useState<number>(1.0);
  const [discount, setDiscount] = useState<number>(0.75);
  const [stepIdx, setStepIdx] = useState<number>(3);
  const cardRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const stats = useMemo(() => buildStats(preset.sentences), [preset]);
  const testTokens = useMemo(() => preset.testSentence.trim().split(/\s+/), [preset]);

  useEffect(() => {
    setStepIdx(testTokens.length - 1);
  }, [presetId, testTokens.length]);

  useEffect(() => {
    if (reducedMotion || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
  }, [method, presetId, stepIdx, reducedMotion]);

  const evalRows = useMemo(() => {
    const rows: {
      idx: number;
      prev: string;
      curr: string;
      rawCount: number;
      prob: number;
      negLog2P: number | null;
      detail: string;
    }[] = [];

    for (let i = 1; i < testTokens.length; i++) {
      const prev = testTokens[i - 1];
      const curr = testTokens[i];
      const res = bigramProb(prev, curr, stats, method, alpha, discount);
      rows.push({
        idx: i,
        prev,
        curr,
        rawCount: stats.bigramCounts.get(`${prev}\t${curr}`) ?? 0,
        prob: res.prob,
        negLog2P: res.prob > 0 ? -Math.log2(res.prob) : null,
        detail: res.detail,
      });
    }
    return rows;
  }, [testTokens, stats, method, alpha, discount]);

  const perplexityInfo = useMemo(() => {
    const hasZero = evalRows.some((r) => r.prob <= 0);
    if (hasZero) {
      return { ppl: Infinity, crossEntropy: Infinity, valid: false };
    }
    const sumNegLog2 = evalRows.reduce((acc, r) => acc + (r.negLog2P ?? 0), 0);
    const H = sumNegLog2 / Math.max(1, evalRows.length);
    return { ppl: Math.pow(2, H), crossEntropy: H, valid: true };
  }, [evalRows]);

  const readingProbs = useMemo(() => {
    const candidates = ['books', 'glasses', 'francisco', 'new'];
    return candidates.map((w) => ({
      word: w,
      rawCount: stats.unigramCounts.get(w) ?? 0,
      contCount: stats.continuationLeft.get(w) ?? 0,
      kn: bigramProb('reading', w, stats, 'kneser_ney', alpha, discount).prob,
      lap: bigramProb('reading', w, stats, 'laplace', alpha, discount).prob,
    }));
  }, [stats, alpha, discount]);

  const activeRow = evalRows[Math.min(stepIdx - 1, evalRows.length - 1)] ?? evalRows[0];

  return (
    <CustomLab
      title="N-gram Perplexity & Smoothing Laboratory"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setPresetId('francisco');
            setMethod('kneser_ney');
            setAlpha(1.0);
            setDiscount(0.75);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      {/* Controls Row */}
      <div className="lab-grid-2">
        <div className="panel-box">
          <div className="panel-box-title">1. Corpus &amp; Held-Out Test Sentence</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.5rem' }}>
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`step-pill ${presetId === p.id ? 'active' : ''}`}
                onClick={() => setPresetId(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--accent)', marginBottom: '0.35rem' }}>
            Test: {preset.testSentence}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
            {preset.note}
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title">2. Smoothing Estimator &amp; Hyperparameters</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.6rem' }}>
            {(
              [
                ['mle', 'MLE (Unsmoothed)'],
                ['laplace', 'Laplace (+α)'],
                ['good_turing', 'Good–Turing'],
                ['kneser_ney', 'Interpolated Kneser–Ney'],
              ] as [SmoothingMethod, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${method === id ? 'active' : ''}`}
                onClick={() => setMethod(id)}
              >
                {label}
              </button>
            ))}
          </div>

          {method === 'laplace' && (
            <label className="slider-control">
              <span>
                Add-α parameter: <strong className="mono">{alpha.toFixed(2)}</strong> (|V| = {stats.vocabSize})
              </span>
              <input
                type="range"
                min={0.05}
                max={2.0}
                step={0.05}
                value={alpha}
                onChange={(e) => setAlpha(Number(e.target.value))}
              />
            </label>
          )}

          {method === 'kneser_ney' && (
            <label className="slider-control">
              <span>
                Absolute discount d: <strong className="mono">{discount.toFixed(2)}</strong>
              </span>
              <input
                type="range"
                min={0.1}
                max={0.95}
                step={0.05}
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
              />
            </label>
          )}

          {(method === 'mle' || method === 'good_turing') && (
            <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
              {method === 'mle'
                ? 'MLE assigns 0 mass to any unseen bigram — guaranteed Perplexity = ∞ on novel word pairs.'
                : `Good–Turing reserves N₁/N = ${stats.freqOfFreq.get(1) ?? 0}/${stats.totalBigrams} total mass for unseen bigrams using singleton counts.`}
            </div>
          )}
        </div>
      </div>

      {/* Perplexity Banner */}
      <div className={`lab-banner ${perplexityInfo.valid ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', fontWeight: 650 }}>
          {perplexityInfo.valid ? (
            <CheckCircle2 size={16} style={{ color: 'var(--ok)' }} />
          ) : (
            <AlertTriangle size={16} style={{ color: 'var(--danger)' }} />
          )}
          <span>
            Cross-Entropy H ={' '}
            <span className="mono">
              {perplexityInfo.valid ? `${perplexityInfo.crossEntropy.toFixed(3)} bits/tok` : '∞'}
            </span>{' '}
            &nbsp;|&nbsp; Perplexity PPL = 2^H ={' '}
            <span className="mono">
              {perplexityInfo.valid ? perplexityInfo.ppl.toFixed(2) : '∞ (Zero-Probability Collapse)'}
            </span>
          </span>
        </div>
        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          N = {evalRows.length} predicted tokens · |V| = {stats.vocabSize} types
        </div>
      </div>

      {/* Token-by-Token Trace + Continuation Demo */}
      <div ref={cardRef} className="lab-grid-2">
        <div className="panel-box">
          <div className="panel-box-title">Test Sequence Bigram Stepper</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {evalRows.map((row, idx) => {
              const isSelected = activeRow?.idx === row.idx;
              return (
                <button
                  key={`${row.prev}-${row.curr}-${idx}`}
                  type="button"
                  onClick={() => setStepIdx(idx + 1)}
                  style={{
                    textAlign: 'left',
                    padding: '0.45rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${
                      row.prob === 0
                        ? 'var(--danger-border)'
                        : isSelected
                          ? 'var(--accent)'
                          : 'var(--border)'
                    }`,
                    background:
                      row.prob === 0
                        ? 'var(--danger-soft)'
                        : isSelected
                          ? 'var(--accent-soft)'
                          : 'var(--bg-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
                    P({row.curr} | {row.prev})
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.77rem',
                      fontWeight: 700,
                      color: row.prob === 0 ? 'var(--danger)' : 'var(--ok)',
                    }}
                  >
                    {row.prob === 0 ? '0.0000' : row.prob.toFixed(4)} (
                    {row.negLog2P !== null ? `${row.negLog2P.toFixed(2)} b` : '∞ b'})
                  </span>
                </button>
              );
            })}
          </div>
          {activeRow && (
            <div
              style={{
                marginTop: '0.55rem',
                padding: '0.45rem 0.6rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-code)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
              }}
            >
              <strong>Step {activeRow.idx} formula:</strong> <span className="mono">{activeRow.detail}</span>
            </div>
          )}
        </div>

        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            <Sparkles size={13} style={{ display: 'inline', marginRight: 4, color: 'var(--purple)' }} />
            Why Kneser–Ney Beats Raw Unigrams after &ldquo;reading&rdquo;
          </div>
          {presetId === 'francisco' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                Compare P(w | &ldquo;reading&rdquo;) across candidates: &ldquo;francisco&rdquo; has higher raw frequency (6) than &ldquo;glasses&rdquo; (4), yet appears in only <strong>1</strong> left context (&ldquo;san&rdquo;).
              </div>
              {readingProbs.map((item) => (
                <div
                  key={item.word}
                  style={{
                    padding: '0.42rem 0.6rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-subtle)',
                    fontSize: '0.76rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 650 }}>
                    <span className="mono">&ldquo;{item.word}&rdquo;</span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      raw={item.rawCount} | N₁₊(• w)={item.contCount}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.2rem' }}>
                    <span style={{ color: 'var(--accent)' }}>
                      P_KN: <strong className="mono">{item.kn.toFixed(4)}</strong>
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      P_Laplace: <span className="mono">{item.lap.toFixed(4)}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              In this mini corpus, total unique bigrams = <strong className="mono">{stats.totalUniqueBigrams}</strong>.
              Switch to the <em>San Francisco vs. Glasses</em> preset to inspect Kneser–Ney continuation counts{' '}
              <span className="mono">N₁₊(• w)</span> vs. raw unigram counts directly.
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
