import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type AttentionMode = 'bottleneck' | 'bahdanau' | 'luong';

interface SentenceExample {
  id: string;
  label: string;
  src: string[];
  tgt: string[];
  /** Encoded 2D key/hidden projections for each source token (for real dot/additive math). */
  srcVecs: [number, number][];
  /** Decoder query vectors at each step t (pre-update s_{t-1} for Bahdanau, post-update s_t for Luong). */
  tgtVecs: [number, number][];
  /** Human-readable linguistic note per target step t. */
  stepNotes: string[];
}

const EXAMPLES: SentenceExample[] = [
  {
    id: 'chat-noir',
    label: 'FR → EN: Adjective-Noun Inversion',
    src: ['Le', 'chat', 'noir', 'dort', 'ici'],
    tgt: ['The', 'black', 'cat', 'sleeps', 'here'],
    srcVecs: [
      [1.8, 0.2],  // Le (determiner)
      [0.4, 1.9],  // chat (noun: cat)
      [-0.2, 1.7], // noir (adj: black) - distinct x sign
      [1.5, -1.3], // dort (verb: sleeps)
      [-1.4, -1.2],// ici (adverb: here)
    ],
    tgtVecs: [
      [1.9, 0.1],  // The -> aligns strongly to Le
      [-0.5, 1.8], // black -> crosses over to noir (index 2)!
      [0.6, 1.8],  // cat -> crosses back to chat (index 1)!
      [1.6, -1.4], // sleeps -> dort (index 3)
      [-1.5, -1.3],// here -> ici (index 4)
    ],
    stepNotes: [
      'Determiner "The" aligns cleanly to source position 0 ("Le").',
      'Non-monotonic swap! French puts adjective after noun ("chat noir"), so decoder query for "black" jumps ahead to i=2 ("noir").',
      'Decoder now looks backward to i=1 ("chat") to emit "cat", impossible for a monotonic hard cursor.',
      'Verb "sleeps" aligns to i=3 ("dort") with minimal interference from earlier noun phrase.',
      'Locative adverb "here" attends to i=4 ("ici").',
    ],
  },
  {
    id: 'negation-span',
    label: 'FR → EN: Long-Range Negation Span',
    src: ['Je', 'ne', 'vois', 'pas', 'le', 'grand', 'chien'],
    tgt: ['I', 'do', 'not', 'see', 'the', 'big', 'dog'],
    srcVecs: [
      [1.9, 0.3],   // Je
      [-1.6, 1.2],  // ne
      [0.7, -1.7],  // vois
      [-1.7, 1.4],  // pas
      [1.5, 0.9],   // le
      [-0.4, -1.8], // grand
      [0.3, 1.9],   // chien
    ],
    tgtVecs: [
      [1.8, 0.2],   // I -> Je
      [-1.3, 1.1],  // do -> ne / pas split
      [-1.8, 1.5],  // not -> joins ne + pas across "vois"!
      [0.8, -1.8],  // see -> vois
      [1.6, 0.8],   // the -> le
      [-0.5, -1.8], // big -> grand
      [0.4, 1.9],   // dog -> chien
    ],
    stepNotes: [
      'Subject pronoun "I" aligns to "Je" (i=0).',
      'Auxiliary "do" softly splits attention across the circumfix negation markers "ne" (i=1) and "pas" (i=3).',
      'Negation "not" merges non-adjacent French tokens "ne" (i=1) and "pas" (i=3) spanning across the main verb "vois".',
      'Main verb "see" focuses tightly on i=2 ("vois").',
      'Determiner "the" aligns to i=4 ("le").',
      'Adjective "big" aligns to i=5 ("grand").',
      'Head noun "dog" aligns to i=6 ("chien").',
    ],
  },
];

function softmax(scores: number[]): number[] {
  const maxS = Math.max(...scores);
  const exps = scores.map((s) => Math.exp(s - maxS));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

/**
 * Deterministic educational scoring for the three Seq2Seq mechanisms:
 * - bottleneck: ignores query and attends only to final encoder state h_L (fixed vector!)
 * - bahdanau: additive tanh(W1 h_i + W2 s_{t-1}) projected by v_a^T
 * - luong: multiplicative dot product s_t^T W h_i scaled by temperature
 */
function computeAttentionRow(
  ex: SentenceExample,
  tIdx: number,
  mode: AttentionMode,
  sharpness: number
): { rawScores: number[]; weights: number[] } {
  const n = ex.src.length;
  if (mode === 'bottleneck') {
    const rawScores = ex.src.map((_, i) => (i === n - 1 ? 6.0 : -6.0));
    const weights = ex.src.map((_, i) => (i === n - 1 ? 1.0 : 0.0));
    return { rawScores, weights };
  }

  const q = ex.tgtVecs[tIdx];
  const rawScores = ex.srcVecs.map((h) => {
    if (mode === 'bahdanau') {
      // Additive alignment: v_a^T tanh(W_h h_i + W_s s_{t-1})
      // Using two hidden alignment units with fixed educational weights
      const u1 = Math.tanh(0.85 * h[0] + 0.85 * q[0]);
      const u2 = Math.tanh(0.85 * h[1] + 0.85 * q[1]);
      // Add subtle norm penalty when opposite signs cancel, scaled by sharpness
      const align = 1.9 * (u1 * (h[0] * q[0] >= 0 ? 1 : -0.4) + u2 * (h[1] * q[1] >= 0 ? 1 : -0.4));
      const cosine = (h[0] * q[0] + h[1] * q[1]) / (Math.hypot(h[0], h[1]) * Math.hypot(q[0], q[1]) + 1e-6);
      return sharpness * (0.55 * align + 1.45 * cosine);
    }
    // Luong multiplicative dot: s_t^T h_i / sqrt(d)
    const dot = (h[0] * q[0] + h[1] * q[1]) / Math.SQRT2;
    return sharpness * dot;
  });

  return { rawScores, weights: softmax(rawScores) };
}

export function AttentionAlignmentNmtLab() {
  const { reducedMotion } = useSlidePlayback();
  const [exId, setExId] = useState<string>(EXAMPLES[0].id);
  const [mode, setMode] = useState<AttentionMode>('bahdanau');
  const [stepIdx, setStepIdx] = useState<number>(1); // Start on non-monotonic "black"
  const [sharpness, setSharpness] = useState<number>(1.3);
  const [srcLen, setSrcLen] = useState<number>(28);
  const rootRef = useRef<HTMLDivElement>(null);

  const ex = useMemo(
    () => EXAMPLES.find((e) => e.id === exId) ?? EXAMPLES[0],
    [exId]
  );

  const clampedStep = Math.min(stepIdx, ex.tgt.length - 1);

  const matrix = useMemo(() => {
    return ex.tgt.map((_, t) => computeAttentionRow(ex, t, mode, sharpness));
  }, [ex, mode, sharpness]);

  const activeRow = matrix[clampedStep];
  const peakSrcIdx = activeRow.weights.reduce(
    (best, w, i, arr) => (w > arr[best] ? i : best),
    0
  );

  // Context vector c_t = sum_i alpha_{t,i} h_i
  const contextVec = useMemo(() => {
    let c0 = 0;
    let c1 = 0;
    ex.srcVecs.forEach((h, i) => {
      c0 += activeRow.weights[i] * h[0];
      c1 += activeRow.weights[i] * h[1];
    });
    return [c0, c1] as [number, number];
  }, [ex, activeRow]);

  // Simulated BLEU vs source sentence length curve (Cho et al. 2014 pattern)
  const bottleneckBleu = useMemo(() => {
    const peak = 31;
    const drop = Math.max(0, srcLen - 12) * 0.52;
    return Math.max(6.5, Number((peak - drop).toFixed(1)));
  }, [srcLen]);

  const attentionBleu = useMemo(() => {
    const base = 33.4;
    const gentle = Math.max(0, srcLen - 35) * 0.08;
    return Number((base - gentle).toFixed(1));
  }, [srcLen]);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-active-attn="true"]',
        { scale: 0.94, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.28, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [clampedStep, mode, exId, reducedMotion]);

  const modeLabel: Record<AttentionMode, string> = {
    bottleneck: 'Fixed Bottleneck (No Attention)',
    bahdanau: 'Bahdanau (Additive MLP)',
    luong: 'Luong (Multiplicative Dot)',
  };

  return (
    <CustomLab
      title="Seq2Seq Bottleneck vs. Bahdanau & Luong Alignment Lab"
      badge="Interactive Trace"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {EXAMPLES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`step-btn ${exId === item.id ? 'active' : ''}`}
              onClick={() => {
                setExId(item.id);
                setStepIdx(item.id === 'chat-noir' ? 1 : 2);
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setMode('bahdanau');
              setSharpness(1.3);
              setStepIdx(exId === 'chat-noir' ? 1 : 2);
              setSrcLen(28);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Mechanism & Step Controls */}
        <div className="lab-banner">
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {(['bottleneck', 'bahdanau', 'luong'] as AttentionMode[]).map((m) => (
              <button
                key={m}
                type="button"
                className={`step-btn ${mode === m ? 'primary' : ''}`}
                onClick={() => setMode(m)}
              >
                {modeLabel[m]}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
            <button
              type="button"
              className="step-btn"
              disabled={clampedStep === 0}
              onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            >
              <ChevronLeft size={14} /> Prev Token
            </button>
            <span className="slide-counter">
              t = {clampedStep + 1} / {ex.tgt.length} ({ex.tgt[clampedStep]})
            </span>
            <button
              type="button"
              className="step-btn primary"
              disabled={clampedStep === ex.tgt.length - 1}
              onClick={() => setStepIdx((s) => Math.min(ex.tgt.length - 1, s + 1))}
            >
              Next Token <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Sliders */}
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Alignment Score Scale (inverse temperature)</span>
                <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                  {sharpness.toFixed(2)}×
                </span>
              </div>
              <input
                type="range"
                min={0.4}
                max={2.4}
                step={0.1}
                value={sharpness}
                disabled={mode === 'bottleneck'}
                onChange={(e) => setSharpness(parseFloat(e.target.value))}
              />
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {mode === 'bottleneck'
                  ? 'Disabled in Fixed Bottleneck mode: decoder only reads final encoder state h_L.'
                  : 'Higher scale sharpens softmax α_{t,i} toward the single best-aligned source token.'}
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Source Sequence Length (L tokens)</span>
                <span className="mono" style={{ color: 'var(--purple)', fontWeight: 700 }}>
                  L = {srcLen} tokens
                </span>
              </div>
              <input
                type="range"
                min={8}
                max={60}
                step={2}
                value={srcLen}
                onChange={(e) => setSrcLen(parseInt(e.target.value, 10))}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem' }}>
                <span>
                  Fixed-Vector BLEU:{' '}
                  <strong className="mono" style={{ color: bottleneckBleu < 20 ? 'var(--danger)' : 'var(--warn)' }}>
                    {bottleneckBleu}
                  </strong>
                </span>
                <span>
                  Attention BLEU:{' '}
                  <strong className="mono" style={{ color: 'var(--ok)' }}>
                    {attentionBleu}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Alignment Matrix + Live Vector Trace */}
        <div className="lab-grid-2">
          <div className="panel-box" style={{ overflowX: 'auto' }}>
            <div className="panel-box-title">
              Soft Alignment Matrix α(t, i) — Click any target row
            </div>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.77rem',
                fontFamily: 'var(--font-mono)',
              }}
            >
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.3rem 0.35rem', color: 'var(--text-muted)' }}>
                    Target \ Src
                  </th>
                  {ex.src.map((tok, i) => (
                    <th
                      key={`${tok}-${i}`}
                      style={{
                        textAlign: 'center',
                        padding: '0.3rem 0.25rem',
                        color: i === peakSrcIdx ? 'var(--accent)' : 'var(--text)',
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      {tok}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ex.tgt.map((tgtTok, t) => {
                  const isCurrent = t === clampedStep;
                  const row = matrix[t];
                  return (
                    <tr
                      key={`${tgtTok}-${t}`}
                      onClick={() => setStepIdx(t)}
                      data-active-attn={isCurrent ? 'true' : undefined}
                      style={{
                        cursor: 'pointer',
                        background: isCurrent ? 'var(--accent-soft)' : 'transparent',
                        outline: isCurrent ? '1.5px solid var(--accent)' : 'none',
                      }}
                    >
                      <td
                        style={{
                          padding: '0.36rem 0.35rem',
                          fontWeight: isCurrent ? 700 : 500,
                          color: isCurrent ? 'var(--accent)' : 'var(--text)',
                        }}
                      >
                        {t + 1}. {tgtTok}
                      </td>
                      {row.weights.map((w, i) => {
                        const alphaBg =
                          mode === 'bottleneck'
                            ? i === ex.src.length - 1
                              ? 'var(--danger-soft)'
                              : 'transparent'
                            : `rgba(29, 78, 216, ${Math.min(0.85, Math.max(0.04, w * 0.95))})`;
                        const highContrast = mode !== 'bottleneck' && w > 0.52;
                        return (
                          <td
                            key={`${t}-${i}`}
                            style={{
                              textAlign: 'center',
                              padding: '0.36rem 0.2rem',
                              background: alphaBg,
                              color: highContrast ? '#ffffff' : 'var(--text)',
                              fontWeight: w > 0.35 ? 700 : 400,
                              border: '1px solid var(--border)',
                            }}
                          >
                            {w.toFixed(2)}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div className="panel-box-title">
              Live Calculation at Step t = {clampedStep + 1} (&ldquo;{ex.tgt[clampedStep]}&rdquo;)
            </div>
            <div className="kv-list">
              <div className="kv-row">
                <span>Query vector used:</span>
                <span className="mono" style={{ color: 'var(--purple)', fontWeight: 600 }}>
                  {mode === 'bahdanau'
                    ? `s_{t-1} = [${ex.tgtVecs[clampedStep][0].toFixed(1)}, ${ex.tgtVecs[clampedStep][1].toFixed(1)}]`
                    : mode === 'luong'
                    ? `s_t = [${ex.tgtVecs[clampedStep][0].toFixed(1)}, ${ex.tgtVecs[clampedStep][1].toFixed(1)}]`
                    : 'None (reads fixed h_L only)'}
                </span>
              </div>
              <div className="kv-row">
                <span>Peak source focus:</span>
                <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                  i={peakSrcIdx} &ldquo;{ex.src[peakSrcIdx]}&rdquo; (α = {activeRow.weights[peakSrcIdx].toFixed(3)})
                </span>
              </div>
              <div className="kv-row">
                <span>Context vector c_t:</span>
                <span className="mono" style={{ color: 'var(--teal)', fontWeight: 600 }}>
                  [{contextVec[0].toFixed(2)}, {contextVec[1].toFixed(2)}]
                </span>
              </div>
              <div className="kv-row">
                <span>Raw scores e_(t,i):</span>
                <span className="mono" style={{ fontSize: '0.74rem' }}>
                  [{activeRow.rawScores.map((s) => s.toFixed(1)).join(', ')}]
                </span>
              </div>
            </div>

            <div
              className={`lab-banner ${
                mode === 'bottleneck' ? 'lab-banner--danger' : 'lab-banner--ok'
              }`}
              style={{ marginTop: 'auto', fontSize: '0.8rem' }}
            >
              <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                <Sparkles size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  {mode === 'bottleneck' ? (
                    <>
                      <strong>Information Bottleneck Fault:</strong> Without attention, the decoder only receives{' '}
                      <code>h_L</code> (&ldquo;{ex.src[ex.src.length - 1]}&rdquo;) at step 0 and receives no dynamic
                      lookup for &ldquo;{ex.tgt[clampedStep]}&rdquo;. At L = {srcLen}, earlier tokens get overwritten.
                    </>
                  ) : (
                    <>
                      <strong>
                        {mode === 'bahdanau' ? 'Bahdanau Pre-RNN Lookup:' : 'Luong Post-RNN Lookup:'}
                      </strong>{' '}
                      {ex.stepNotes[clampedStep]}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
