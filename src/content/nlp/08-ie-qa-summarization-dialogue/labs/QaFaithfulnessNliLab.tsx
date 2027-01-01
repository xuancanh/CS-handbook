import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2, FileSearch, Layers, RotateCcw, ShieldAlert } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'nli' | 'qa_span';

interface ClaimItem {
  id: string;
  text: string;
  /** Entailment, Neutral, Contradiction probabilities against best-matching source sentence */
  bestSourceIdx: number;
  entail: number;
  neutral: number;
  contra: number;
}

interface SummaryCandidate {
  id: string;
  label: string;
  tag: string;
  text: string;
  bertScoreF1: number;
  claims: ClaimItem[];
}

const SOURCE_SENTENCES = [
  'S1: In 2024, NovaGrid reduced datacenter cooling water usage by 38% across three Oregon facilities.',
  'S2: The retrofit replaced evaporative towers with closed-loop liquid cooling manifolds.',
  'S3: Annual electricity overhead fell by 11 megawatts, saving $4.2M without reducing compute capacity.',
];

const SOURCE_FULL = SOURCE_SENTENCES.map((s) => s.replace(/^S\d:\s*/, '')).join(' ');

const CANDIDATES: SummaryCandidate[] = [
  {
    id: 'paraphrase',
    label: 'A. Faithful Paraphrase',
    tag: 'High Factuality · Low ROUGE',
    text: 'Closed-loop liquid manifolds enabled NovaGrid’s Oregon sites to cut cooling water consumption by over a third and trim power draw by 11 MW in 2024.',
    bertScoreF1: 0.91,
    claims: [
      {
        id: 'c1',
        text: 'Closed-loop liquid manifolds were deployed at NovaGrid Oregon sites.',
        bestSourceIdx: 1,
        entail: 0.94,
        neutral: 0.05,
        contra: 0.01,
      },
      {
        id: 'c2',
        text: 'Cooling water consumption dropped by 38% (over a third) in 2024.',
        bestSourceIdx: 0,
        entail: 0.92,
        neutral: 0.07,
        contra: 0.01,
      },
      {
        id: 'c3',
        text: 'Power draw fell by 11 MW.',
        bestSourceIdx: 2,
        entail: 0.96,
        neutral: 0.03,
        contra: 0.01,
      },
    ],
  },
  {
    id: 'entity_swap',
    label: 'B. Entity-Swap Hallucination',
    tag: 'High ROUGE Trap · Intrinsic Error',
    text: 'In 2024, NovaGrid increased datacenter cooling water usage by 38% across three Texas facilities while saving $4.2M.',
    bertScoreF1: 0.93,
    claims: [
      {
        id: 'c1',
        text: 'NovaGrid increased cooling water usage by 38% in 2024.',
        bestSourceIdx: 0,
        entail: 0.02,
        neutral: 0.04,
        contra: 0.94,
      },
      {
        id: 'c2',
        text: 'The three facilities were located in Texas.',
        bestSourceIdx: 0,
        entail: 0.03,
        neutral: 0.06,
        contra: 0.91,
      },
      {
        id: 'c3',
        text: 'NovaGrid saved $4.2M.',
        bestSourceIdx: 2,
        entail: 0.95,
        neutral: 0.04,
        contra: 0.01,
      },
    ],
  },
  {
    id: 'extrinsic',
    label: 'C. Extrinsic Fabrication',
    tag: 'Unverifiable Claim · Neutral NLI',
    text: 'NovaGrid replaced evaporative towers with closed-loop liquid cooling in Oregon, cutting water by 38% after signing a $90M hardware contract with NVIDIA.',
    bertScoreF1: 0.87,
    claims: [
      {
        id: 'c1',
        text: 'Closed-loop liquid cooling replaced evaporative towers in Oregon.',
        bestSourceIdx: 1,
        entail: 0.95,
        neutral: 0.04,
        contra: 0.01,
      },
      {
        id: 'c2',
        text: 'Cooling water dropped by 38%.',
        bestSourceIdx: 0,
        entail: 0.97,
        neutral: 0.02,
        contra: 0.01,
      },
      {
        id: 'c3',
        text: 'NovaGrid signed a $90M hardware contract with NVIDIA.',
        bestSourceIdx: 2,
        entail: 0.04,
        neutral: 0.91,
        contra: 0.05,
      },
    ],
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function computeRouge(reference: string, candidate: string) {
  const refToks = tokenize(reference);
  const candToks = tokenize(candidate);

  const countMap = (arr: string[]) => {
    const m = new Map<string, number>();
    for (const t of arr) m.set(t, (m.get(t) ?? 0) + 1);
    return m;
  };

  // ROUGE-1
  const ref1 = countMap(refToks);
  const cand1 = countMap(candToks);
  let overlap1 = 0;
  for (const [tok, cnt] of cand1) {
    overlap1 += Math.min(cnt, ref1.get(tok) ?? 0);
  }
  const p1 = overlap1 / Math.max(candToks.length, 1);
  const r1 = overlap1 / Math.max(refToks.length, 1);
  const f1 = p1 + r1 > 0 ? (2 * p1 * r1) / (p1 + r1) : 0;

  // ROUGE-2
  const bigrams = (arr: string[]) => arr.slice(0, -1).map((t, i) => `${t}_${arr[i + 1]}`);
  const ref2 = countMap(bigrams(refToks));
  const cand2 = countMap(bigrams(candToks));
  let overlap2 = 0;
  for (const [bg, cnt] of cand2) {
    overlap2 += Math.min(cnt, ref2.get(bg) ?? 0);
  }
  const p2 = overlap2 / Math.max(candToks.length - 1, 1);
  const r2 = overlap2 / Math.max(refToks.length - 1, 1);
  const f2 = p2 + r2 > 0 ? (2 * p2 * r2) / (p2 + r2) : 0;

  // ROUGE-L via LCS
  const n = refToks.length;
  const m = candToks.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      dp[i][j] =
        refToks[i - 1] === candToks[j - 1]
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  const lcs = dp[n][m];
  const pl = lcs / Math.max(m, 1);
  const rl = lcs / Math.max(n, 1);
  const fl = pl + rl > 0 ? (2 * pl * rl) / (pl + rl) : 0;

  return { rouge1: f1, rouge2: f2, rougeL: fl, lcs };
}

interface QaScenario {
  id: string;
  label: string;
  question: string;
  tokens: string[];
  /** Start & end logits for tokens (index 0 is [CLS]) */
  startLogits: number[];
  endLogits: number[];
  maxSpanLen: number;
}

const QA_SCENARIOS: QaScenario[] = [
  {
    id: 'answerable',
    label: 'Q1: Answerable ("How much water did NovaGrid cut?")',
    question: 'By how much did NovaGrid reduce cooling water usage?',
    tokens: ['[CLS]', 'NovaGrid', 'cut', 'cooling', 'water', 'usage', 'by', '38', '%', 'in', 'Oregon', '.'],
    startLogits: [0.6, 0.2, 0.5, 0.8, 0.9, 0.4, 2.1, 4.9, 1.2, 0.1, 0.3, -1.0],
    endLogits: [0.5, 0.1, 0.2, 0.4, 0.6, 0.5, 0.7, 2.0, 5.1, 0.4, 0.9, -0.8],
    maxSpanLen: 5,
  },
  {
    id: 'unanswerable',
    label: 'Q2: Unanswerable Trap ("What was the GPU vendor?")',
    question: 'Which GPU vendor supplied NovaGrid’s Oregon datacenters?',
    tokens: ['[CLS]', 'NovaGrid', 'cut', 'cooling', 'water', 'usage', 'by', '38', '%', 'in', 'Oregon', '.'],
    startLogits: [3.8, 2.3, 0.4, 0.6, 0.3, 0.2, 0.1, 0.5, 0.2, 0.4, 2.1, -1.0],
    endLogits: [3.9, 2.2, 0.3, 0.5, 0.4, 0.3, 0.2, 0.4, 0.3, 0.2, 2.0, -1.0],
    maxSpanLen: 5,
  },
];

export function QaFaithfulnessNliLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('nli');
  const [candId, setCandId] = useState<string>('entity_swap');
  const [entailThreshold, setEntailThreshold] = useState<number>(0.7);
  const [qaScenarioId, setQaScenarioId] = useState<string>('answerable');
  const [nullThreshold, setNullThreshold] = useState<number>(0.0);

  const stageRef = useRef<HTMLDivElement>(null);

  const candidate = useMemo(
    () => CANDIDATES.find((c) => c.id === candId) ?? CANDIDATES[0],
    [candId]
  );

  const rouge = useMemo(() => computeRouge(SOURCE_FULL, candidate.text), [candidate.text]);

  const nliStats = useMemo(() => {
    const scores = candidate.claims.map((c) => {
      const verdict =
        c.contra >= 0.5
          ? 'Contradiction'
          : c.entail >= entailThreshold
          ? 'Entailed'
          : 'Unverified / Neutral';
      return { ...c, verdict, netScore: c.entail - c.contra };
    });
    const avgEntail = scores.reduce((acc, s) => acc + s.entail, 0) / scores.length;
    const minEntail = Math.min(...scores.map((s) => s.entail));
    const maxContra = Math.max(...scores.map((s) => s.contra));
    const passed = scores.every((s) => s.entail >= entailThreshold && s.contra < 0.5);
    return { scores, avgEntail, minEntail, maxContra, passed };
  }, [candidate, entailThreshold]);

  const qaScenario = useMemo(
    () => QA_SCENARIOS.find((q) => q.id === qaScenarioId) ?? QA_SCENARIOS[0],
    [qaScenarioId]
  );

  const qaDecoding = useMemo(() => {
    const { tokens, startLogits, endLogits, maxSpanLen } = qaScenario;
    const sNull = startLogits[0] + endLogits[0];
    let bestScore = -Infinity;
    let bestI = 1;
    let bestJ = 1;
    for (let i = 1; i < tokens.length; i++) {
      for (let j = i; j < Math.min(tokens.length, i + maxSpanLen); j++) {
        const sc = startLogits[i] + endLogits[j];
        if (sc > bestScore) {
          bestScore = sc;
          bestI = i;
          bestJ = j;
        }
      }
    }
    const diff = sNull - bestScore;
    const abstained = diff > nullThreshold;
    const predictedSpan = tokens.slice(bestI, bestJ + 1).join(' ');
    return { sNull, bestScore, bestI, bestJ, diff, abstained, predictedSpan };
  }, [qaScenario, nullThreshold]);

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [mode, candId, qaScenarioId, reducedMotion]);

  return (
    <CustomLab
      title="QA Span Decoding & NLI Faithfulness Auditor"
      badge="Chapter 8 Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${mode === 'nli' ? 'active' : ''}`}
            onClick={() => setMode('nli')}
          >
            <ShieldAlert size={13} /> NLI Faithfulness vs. ROUGE
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'qa_span' ? 'active' : ''}`}
            onClick={() => setMode('qa_span')}
          >
            <FileSearch size={13} /> Extractive QA &amp; [CLS] Null-Span
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setCandId('entity_swap');
              setEntailThreshold(0.7);
              setQaScenarioId('answerable');
              setNullThreshold(0.0);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        {mode === 'nli' ? (
          <>
            <div className="step-pills">
              {CANDIDATES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`step-pill ${c.id === candId ? 'active' : ''}`}
                  onClick={() => setCandId(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Source Document (Premise Sentences)</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem' }}>
                  {SOURCE_SENTENCES.map((s, idx) => (
                    <div
                      key={s}
                      style={{
                        padding: '0.4rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <strong className="mono" style={{ color: 'var(--accent)' }}>
                        [Premise {idx + 1}]
                      </strong>{' '}
                      {s.replace(/^S\d:\s*/, '')}
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">
                  Candidate Summary · <span style={{ color: 'var(--accent)' }}>{candidate.tag}</span>
                </div>
                <p style={{ margin: '0 0 0.65rem', fontSize: '0.83rem', color: 'var(--text)' }}>
                  “{candidate.text}”
                </p>
                <div className="slider-control">
                  <div className="kv-row">
                    <span>NLI Claim Entailment Threshold (τ)</span>
                    <strong className="mono">{entailThreshold.toFixed(2)}</strong>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={0.95}
                    step={0.05}
                    value={entailThreshold}
                    onChange={(e) => setEntailThreshold(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>

            <div className="lab-grid-4">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">ROUGE-1 / 2 / L</div>
                <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text)' }}>
                  {(rouge.rouge1 * 100).toFixed(1)}% / {(rouge.rouge2 * 100).toFixed(1)}% /{' '}
                  {(rouge.rougeL * 100).toFixed(1)}%
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  LCS tokens: {rouge.lcs} (surface overlap)
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">BERTScore F1</div>
                <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--purple)' }}>
                  {(candidate.bertScoreF1 * 100).toFixed(1)}%
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  Token embedding similarity
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">NLI Mean / Min Entail</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: nliStats.minEntail >= entailThreshold ? 'var(--ok)' : 'var(--danger)',
                  }}
                >
                  {(nliStats.avgEntail * 100).toFixed(1)}% / {(nliStats.minEntail * 100).toFixed(1)}%
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  Weakest-link atomic claim score
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">CI Faithfulness Gate</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: nliStats.passed ? 'var(--ok)' : 'var(--danger)',
                  }}
                >
                  {nliStats.passed ? 'PASS (Grounded)' : 'FAIL (Flagged)'}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  Max contradiction: {(nliStats.maxContra * 100).toFixed(0)}%
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">
                Atomic Claim Decomposition &amp; NLI Entailment Audit (SummaC / FActScore Style)
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Atomic Claim (Hypothesis)</th>
                    <th>Best Source</th>
                    <th>P(Entail)</th>
                    <th>P(Neutral)</th>
                    <th>P(Contra)</th>
                    <th>Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  {nliStats.scores.map((row) => (
                    <tr
                      key={row.id}
                      className={
                        row.verdict === 'Contradiction'
                          ? 'state-trace-row fault'
                          : row.verdict === 'Unverified / Neutral'
                          ? 'state-trace-row changed'
                          : 'state-trace-row'
                      }
                    >
                      <td style={{ fontSize: '0.8rem' }}>{row.text}</td>
                      <td className="mono">S{row.bestSourceIdx + 1}</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 600 }}>
                        {row.entail.toFixed(2)}
                      </td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>
                        {row.neutral.toFixed(2)}
                      </td>
                      <td className="mono" style={{ color: 'var(--danger)', fontWeight: 600 }}>
                        {row.contra.toFixed(2)}
                      </td>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {row.verdict}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className={`lab-banner ${
                nliStats.passed ? 'lab-banner--ok' : 'lab-banner--danger'
              }`}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
                {nliStats.passed ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                ) : (
                  <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                )}
                <span>
                  {candId === 'entity_swap'
                    ? 'ROUGE-1 and BERTScore are highest on Candidate B despite flipping "reduced" -> "increased" and "Oregon" -> "Texas"! Only NLI catches the contradiction.'
                    : candId === 'extrinsic'
                    ? 'Candidate C adds an unsupported "$90M NVIDIA contract". NLI scores it Neutral (0.91), flagging an extrinsic hallucination.'
                    : 'Candidate A uses heavy paraphrasing ("over a third", "power draw") that lowers ROUGE-2, yet every atomic claim is entailed by S1–S3.'}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="step-pills">
              {QA_SCENARIOS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  className={`step-pill ${q.id === qaScenarioId ? 'active' : ''}`}
                  onClick={() => setQaScenarioId(q.id)}
                >
                  {q.label}
                </button>
              ))}
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Extractive Question &amp; Null-Span Threshold</div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.6rem' }}>
                  Question: {qaScenario.question}
                </div>
                <div className="slider-control">
                  <div className="kv-row">
                    <span>Null-Span Abstention Threshold (τ_null)</span>
                    <strong className="mono">{nullThreshold.toFixed(1)}</strong>
                  </div>
                  <input
                    type="range"
                    min={-2.0}
                    max={4.0}
                    step={0.2}
                    value={nullThreshold}
                    onChange={(e) => setNullThreshold(Number(e.target.value))}
                  />
                </div>
                <div style={{ marginTop: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Decision rule: Abstain if{' '}
                  <span className="mono">
                    S_null - max_(i&lt;=j) (s_i + e_j) &gt; τ_null
                  </span>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Decoding Result</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>[CLS] Null Score (s₀ + e₀)</span>
                    <strong className="mono">{qaDecoding.sNull.toFixed(1)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Best Non-Null Span ({qaDecoding.bestI}..{qaDecoding.bestJ})</span>
                    <strong className="mono">
                      “{qaDecoding.predictedSpan}” ({qaDecoding.bestScore.toFixed(1)})
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Null Margin (S_null − S_best)</span>
                    <strong
                      className="mono"
                      style={{
                        color: qaDecoding.abstained ? 'var(--warn)' : 'var(--ok)',
                      }}
                    >
                      {qaDecoding.diff.toFixed(1)} ({qaDecoding.abstained ? 'ABSTAIN' : 'ANSWER'})
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">
                <Layers size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                Token-Level Start / End Logits (Span [{qaDecoding.bestI}..{qaDecoding.bestJ}] Highlighted)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {qaScenario.tokens.map((tok, idx) => {
                  const isCls = idx === 0;
                  const inSpan =
                    !qaDecoding.abstained && idx >= qaDecoding.bestI && idx <= qaDecoding.bestJ;
                  return (
                    <div
                      key={`${tok}-${idx}`}
                      style={{
                        padding: '0.35rem 0.5rem',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid',
                        borderColor: isCls
                          ? qaDecoding.abstained
                            ? 'var(--warn)'
                            : 'var(--border-strong)'
                          : inSpan
                          ? 'var(--ok)'
                          : 'var(--border)',
                        background: isCls
                          ? qaDecoding.abstained
                            ? 'var(--warn-soft)'
                            : 'var(--bg-subtle)'
                          : inSpan
                          ? 'var(--ok-soft)'
                          : 'var(--bg-elevated)',
                        minWidth: '64px',
                        textAlign: 'center',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                        {tok}
                      </div>
                      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                        s:{qaScenario.startLogits[idx].toFixed(1)} e:{qaScenario.endLogits[idx].toFixed(1)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
