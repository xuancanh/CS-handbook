import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Lock, RotateCcw, Sliders, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'sampling' | 'fsm';

interface TokenCandidate {
  token: string;
  logit: number;
  green: boolean; // deterministic hash partition (gamma = 0.5)
}

const PRESETS: Record<'peaked' | 'flat', { label: string; prompt: string; tokens: TokenCandidate[] }> = {
  peaked: {
    label: 'Peaked (Factual: "The capital of France is")',
    prompt: 'The capital of France is',
    tokens: [
      { token: 'Paris', logit: 6.4, green: false },
      { token: 'located', logit: 4.1, green: true },
      { token: 'Lyon', logit: 2.8, green: true },
      { token: 'a', logit: 2.5, green: false },
      { token: 'the', logit: 2.2, green: true },
      { token: 'known', logit: 1.6, green: false },
      { token: 'Marseille', logit: 1.1, green: true },
      { token: 'banana', logit: -1.5, green: false },
    ],
  },
  flat: {
    label: 'Flat (Creative: "She opened the old wooden door and saw")',
    prompt: 'She opened the old wooden door and saw',
    tokens: [
      { token: 'a', logit: 3.4, green: true },
      { token: 'the', logit: 3.25, green: false },
      { token: 'an', logit: 2.95, green: true },
      { token: 'two', logit: 2.6, green: false },
      { token: 'nothing', logit: 2.4, green: true },
      { token: 'light', logit: 2.15, green: false },
      { token: 'dust', logit: 1.9, green: true },
      { token: 'dragons', logit: 0.9, green: false },
    ],
  },
};

interface FsmStep {
  step: number;
  prefix: string;
  dfaState: string;
  expectedRegex: string;
  allowedTokens: string[];
  blockedExample: string;
  chosenToken: string;
  maskNote: string;
}

const FSM_STEPS: FsmStep[] = [
  {
    step: 0,
    prefix: '',
    dfaState: 'q₀ (START)',
    expectedRegex: '\\{"ok": ',
    allowedTokens: ['{"ok": ', '{"ok":'],
    blockedExample: '"Sure! Here is..." (-∞)',
    chosenToken: '{"ok": ',
    maskNote: 'All conversational preambles ("Sure!", "Here") are masked to -∞ at step 0; multi-char subword token `{"ok": ` advances multiple DFA transitions at once!',
  },
  {
    step: 1,
    prefix: '{"ok": ',
    dfaState: 'q₁ (BOOL_VAL)',
    expectedRegex: '(true|false)',
    allowedTokens: ['true', 'false'],
    blockedExample: '"yes" / null (-∞)',
    chosenToken: 'true',
    maskNote: 'Only boolean literals `true` or `false` survive the DFA mask; strings like `"yes"` are impossible.',
  },
  {
    step: 2,
    prefix: '{"ok": true',
    dfaState: 'q₂ (COMMA_KEY)',
    expectedRegex: ', "score": ',
    allowedTokens: [', "score": ', ','],
    blockedExample: '} / , "extra": (-∞)',
    chosenToken: ', "score": ',
    maskNote: 'Deterministic bridge: Outlines/xgrammar can even fast-forward 1-choice tokens ("coalescing") without running a forward GPU pass!',
  },
  {
    step: 3,
    prefix: '{"ok": true, "score": ',
    dfaState: 'q₃ (INT_DIGITS)',
    expectedRegex: '[0-9]+\\}',
    allowedTokens: ['95', '100', '0', '42'],
    blockedExample: '"high" / 9.5 (-∞)',
    chosenToken: '95',
    maskNote: 'Numeric digit tokens pass; floating-point or quoted strings are masked out.',
  },
  {
    step: 4,
    prefix: '{"ok": true, "score": 95',
    dfaState: 'q₄ (DIGIT_OR_END)',
    expectedRegex: '([0-9]+|\\}|<eos>)',
    allowedTokens: ['}', '0..9'],
    blockedExample: ', "comment": (-∞)',
    chosenToken: '}',
    maskNote: 'Closing brace `}` transitions to accepting state q_acc; once accepted, only `<eos>` is unmasked.',
  },
];

export function SamplingConstrainedFsmLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('sampling');
  const [presetKey, setPresetKey] = useState<'peaked' | 'flat'>('peaked');
  const [temp, setTemp] = useState<number>(1.0);
  const [topK, setTopK] = useState<number>(8);
  const [topP, setTopP] = useState<number>(0.9);
  const [minP, setMinP] = useState<number>(0.05);
  const [delta, setDelta] = useState<number>(0.0);
  const [fsmIdx, setFsmIdx] = useState<number>(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetKey];

  const distribution = useMemo(() => {
    const adjusted = preset.tokens.map((t) => ({
      ...t,
      scaledLogit: t.logit / temp + (t.green ? delta : 0),
    }));
    const sorted = [...adjusted].sort((a, b) => b.scaledLogit - a.scaledLogit);
    const maxL = sorted[0].scaledLogit;
    const exps = sorted.map((t) => Math.exp(t.scaledLogit - maxL));
    const sumExp = exps.reduce((a, b) => a + b, 0);
    const withRawProb = sorted.map((t, idx) => ({
      ...t,
      rank: idx + 1,
      rawProb: exps[idx] / sumExp,
    }));

    const pMax = withRawProb[0].rawProb;
    const minPThreshold = minP * pMax;

    // Apply Top-k, Top-p, and Min-p sequentially to inspect each filter
    let cumProb = 0;
    const evaluated = withRawProb.map((item, idx) => {
      const passK = idx < topK;
      const passP = idx === 0 || cumProb < topP;
      cumProb += item.rawProb;
      const passMinP = item.rawProb >= minPThreshold;
      const kept = passK && passP && passMinP;
      return {
        ...item,
        passK,
        passP,
        passMinP,
        kept,
      };
    });

    const keptSum = evaluated.reduce((acc, item) => acc + (item.kept ? item.rawProb : 0), 0);
    const finalRows = evaluated.map((item) => ({
      ...item,
      finalProb: item.kept && keptSum > 0 ? item.rawProb / keptSum : 0,
    }));

    const entropy = -finalRows.reduce(
      (acc, r) => (r.finalProb > 1e-9 ? acc + r.finalProb * Math.log2(r.finalProb) : acc),
      0
    );
    const greenMass = finalRows.reduce((acc, r) => acc + (r.green ? r.finalProb : 0), 0);
    const keptCount = finalRows.filter((r) => r.kept).length;

    return { rows: finalRows, pMax, minPThreshold, entropy, greenMass, keptCount };
  }, [preset, temp, topK, topP, minP, delta]);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-bar-anim="true"]',
        { opacity: 0.72 },
        { opacity: 1, duration: 0.22, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [presetKey, temp, topK, topP, minP, delta, fsmIdx, tab, reducedMotion]);

  const currentFsm = FSM_STEPS[fsmIdx];

  return (
    <CustomLab
      title="Logit Truncation (Top-k / Top-p / Min-p), Watermarking & CFG/FSM Masking Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'sampling' ? 'primary' : ''}`}
            onClick={() => setTab('sampling')}
          >
            <Sliders size={13} /> Sampling &amp; Watermark
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'fsm' ? 'primary' : ''}`}
            onClick={() => setTab('fsm')}
          >
            <Lock size={13} /> JSON / Regex FSM Mask
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPresetKey('peaked');
              setTemp(1.0);
              setTopK(8);
              setTopP(0.9);
              setMinP(0.05);
              setDelta(0.0);
              setFsmIdx(0);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {tab === 'sampling' ? (
          <>
            {/* Preset Selector */}
            <div className="lab-banner">
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {(['peaked', 'flat'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`step-btn ${presetKey === k ? 'active' : ''}`}
                    onClick={() => setPresetKey(k)}
                  >
                    {PRESETS[k].label}
                  </button>
                ))}
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                Kept: <strong>{distribution.keptCount}/8</strong> · H ={' '}
                <strong>{distribution.entropy.toFixed(2)} bits</strong> · Green prob ={' '}
                <strong style={{ color: distribution.greenMass > 0.65 ? 'var(--ok)' : 'var(--text)' }}>
                  {(distribution.greenMass * 100).toFixed(1)}%
                </strong>
              </div>
            </div>

            {/* Sliders */}
            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="slider-control">
                  <div className="kv-row">
                    <span>Temperature τ</span>
                    <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                      τ = {temp.toFixed(2)}
                    </span>
                  </div>
                  <input type="range" min={0.2} max={2.0} step={0.1} value={temp} onChange={(e) => setTemp(parseFloat(e.target.value))} />
                  <div className="kv-row" style={{ marginTop: '0.35rem' }}>
                    <span>Top-k cap</span>
                    <span className="mono" style={{ color: 'var(--purple)', fontWeight: 700 }}>
                      k = {topK}
                    </span>
                  </div>
                  <input type="range" min={1} max={8} step={1} value={topK} onChange={(e) => setTopK(parseInt(e.target.value, 10))} />
                </div>
              </div>

              <div className="panel-box">
                <div className="slider-control">
                  <div className="kv-row">
                    <span>Nucleus Top-p</span>
                    <span className="mono" style={{ color: 'var(--teal)', fontWeight: 700 }}>
                      p = {topP.toFixed(2)}
                    </span>
                  </div>
                  <input type="range" min={0.2} max={1.0} step={0.05} value={topP} onChange={(e) => setTopP(parseFloat(e.target.value))} />
                  <div className="kv-row" style={{ marginTop: '0.35rem' }}>
                    <span>Min-p (× p_max)</span>
                    <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                      {minP.toFixed(2)} (cut ≥ {(distribution.minPThreshold * 100).toFixed(1)}%)
                    </span>
                  </div>
                  <input type="range" min={0.0} max={0.35} step={0.05} value={minP} onChange={(e) => setMinP(parseFloat(e.target.value))} />
                </div>
              </div>

              <div className="panel-box">
                <div className="slider-control">
                  <div className="kv-row">
                    <span>Watermark Green Bias δ</span>
                    <span className="mono" style={{ color: delta > 0 ? 'var(--ok)' : 'var(--text-muted)', fontWeight: 700 }}>
                      δ = +{delta.toFixed(1)} (γ=0.5)
                    </span>
                  </div>
                  <input type="range" min={0.0} max={3.0} step={0.5} value={delta} onChange={(e) => setDelta(parseFloat(e.target.value))} />
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                    Notice: in a <strong>peaked</strong> distribution (<code>&ldquo;Paris&rdquo;</code>), δ=+2.0 barely shifts mass—high-entropy steps carry the watermark!
                  </div>
                </div>
              </div>
            </div>

            {/* Candidate Probabilities Table */}
            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <div className="panel-box-title">
                Prompt: &ldquo;{preset.prompt} ___&rdquo; — Live Logit-to-Sample Pipeline
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem', fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                    <th style={{ textAlign: 'left', padding: '0.3rem' }}>Token</th>
                    <th style={{ textAlign: 'center', padding: '0.3rem' }}>List</th>
                    <th style={{ textAlign: 'right', padding: '0.3rem' }}>z&#39; = z/τ + δ</th>
                    <th style={{ textAlign: 'right', padding: '0.3rem' }}>Softmax p</th>
                    <th style={{ textAlign: 'center', padding: '0.3rem' }}>Top-k / p / Min-p</th>
                    <th style={{ textAlign: 'left', padding: '0.3rem', width: '32%' }}>Final Renormalized Prob</th>
                  </tr>
                </thead>
                <tbody>
                  {distribution.rows.map((r) => (
                    <tr
                      key={r.token}
                      data-bar-anim="true"
                      style={{
                        opacity: r.kept ? 1 : 0.45,
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      <td style={{ padding: '0.32rem', fontWeight: 700, color: r.kept ? 'var(--text)' : 'var(--text-muted)' }}>
                        &ldquo;{r.token}&rdquo;
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.32rem' }}>
                        <span
                          style={{
                            padding: '0.08rem 0.35rem',
                            borderRadius: 4,
                            fontSize: '0.68rem',
                            background: r.green ? 'var(--ok-soft)' : 'var(--danger-soft)',
                            color: r.green ? 'var(--ok)' : 'var(--danger)',
                          }}
                        >
                          {r.green ? 'GREEN' : 'RED'}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right', padding: '0.32rem' }}>{r.scaledLogit.toFixed(2)}</td>
                      <td style={{ textAlign: 'right', padding: '0.32rem' }}>{(r.rawProb * 100).toFixed(1)}%</td>
                      <td style={{ textAlign: 'center', padding: '0.32rem', fontSize: '0.71rem' }}>
                        {r.passK ? '✓' : '✗'}k · {r.passP ? '✓' : '✗'}p · {r.passMinP ? '✓' : '✗'}m
                      </td>
                      <td style={{ padding: '0.32rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <div style={{ flex: 1, height: 10, background: 'var(--bg-subtle)', borderRadius: 4, overflow: 'hidden' }}>
                            <div
                              style={{
                                width: `${Math.max(r.finalProb * 100, r.kept ? 3 : 0)}%`,
                                height: '100%',
                                background: r.kept ? 'var(--accent)' : 'var(--border-strong)',
                              }}
                            />
                          </div>
                          <span style={{ width: 44, textAlign: 'right', fontWeight: r.kept ? 700 : 400 }}>
                            {(r.finalProb * 100).toFixed(1)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <>
            {/* FSM Constrained Decoding Stepper */}
            <div className="lab-banner">
              <div style={{ fontSize: '0.82rem' }}>
                <strong>Schema:</strong>{' '}
                <code>{`{"ok": (true|false), "score": [0-9]+}`}</code>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <button
                  type="button"
                  className="step-btn"
                  disabled={fsmIdx === 0}
                  onClick={() => setFsmIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <span className="slide-counter">
                  Step {fsmIdx + 1} / {FSM_STEPS.length}
                </span>
                <button
                  type="button"
                  className="step-btn primary"
                  disabled={fsmIdx === FSM_STEPS.length - 1}
                  onClick={() => setFsmIdx((i) => Math.min(FSM_STEPS.length - 1, i + 1))}
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div className="panel-box-title">Active DFA State &amp; Generated Prefix</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>DFA State:</span>
                    <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                      {currentFsm.dfaState}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span>Allowed Regex Transition:</span>
                    <span className="mono" style={{ color: 'var(--purple)' }}>
                      {currentFsm.expectedRegex}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span>Emitted Prefix So Far:</span>
                    <span className="mono" style={{ background: 'var(--bg-subtle)', padding: '0.1rem 0.35rem', borderRadius: 4 }}>
                      {currentFsm.prefix || '<empty>'}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span>Selected Valid Token:</span>
                    <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                      {currentFsm.chosenToken}
                    </span>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div className="panel-box-title">Vocabulary Logit Bitmask (O(1) Lookup)</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {currentFsm.allowedTokens.map((tok) => (
                    <span
                      key={tok}
                      className="mono"
                      style={{
                        padding: '0.2rem 0.5rem',
                        borderRadius: 6,
                        fontSize: '0.77rem',
                        fontWeight: 700,
                        background: 'var(--ok-soft)',
                        border: '1px solid var(--ok)',
                        color: 'var(--ok)',
                      }}
                    >
                      ✓ {tok}
                    </span>
                  ))}
                  <span
                    className="mono"
                    style={{
                      padding: '0.2rem 0.5rem',
                      borderRadius: 6,
                      fontSize: '0.77rem',
                      background: 'var(--danger-soft)',
                      border: '1px solid var(--danger-border)',
                      color: 'var(--danger)',
                    }}
                  >
                    ✗ {currentFsm.blockedExample}
                  </span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  <Sparkles size={13} style={{ verticalAlign: 'middle', color: 'var(--accent)' }} />{' '}
                  {currentFsm.maskNote}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
