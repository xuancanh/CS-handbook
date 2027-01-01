import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { AudioWaveform, Mic, Radio, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'ctc' | 'duplex';

interface CtcWordCase {
  id: 'cat' | 'see';
  label: string;
  target: string;
  vocab: string[];
  /** frame x vocab probabilities */
  probs: number[][];
  validPaths: { path: string[]; prob: number }[];
}

const CTC_CASES: CtcWordCase[] = [
  {
    id: 'cat',
    label: 'Word "cat" (Distinct Letters · T=4)',
    target: 'cat',
    vocab: ['ε', 'c', 'a', 't'],
    probs: [
      [0.10, 0.80, 0.05, 0.05], // t=1: c
      [0.15, 0.35, 0.45, 0.05], // t=2: c or a
      [0.20, 0.05, 0.70, 0.05], // t=3: a
      [0.10, 0.05, 0.05, 0.80], // t=4: t
    ],
    validPaths: [
      { path: ['c', 'a', 'a', 't'], prob: 0.80 * 0.45 * 0.70 * 0.80 },
      { path: ['c', 'c', 'a', 't'], prob: 0.80 * 0.35 * 0.70 * 0.80 },
      { path: ['c', 'ε', 'a', 't'], prob: 0.80 * 0.15 * 0.70 * 0.80 },
      { path: ['c', 'a', 'ε', 't'], prob: 0.80 * 0.45 * 0.20 * 0.80 },
    ],
  },
  {
    id: 'see',
    label: 'Word "see" (Double Letter Needs ε! · T=4)',
    target: 'see',
    vocab: ['ε', 's', 'e'],
    probs: [
      [0.10, 0.80, 0.10], // t=1: s
      [0.15, 0.05, 0.80], // t=2: e
      [0.70, 0.05, 0.25], // t=3: ε (critical separator!)
      [0.10, 0.05, 0.85], // t=4: e
    ],
    validPaths: [
      { path: ['s', 'e', 'ε', 'e'], prob: 0.80 * 0.80 * 0.70 * 0.85 },
      { path: ['s', 'ε', 'e', 'e'], prob: 0.80 * 0.15 * 0.25 * 0.85 },
    ],
  },
];

function collapseCtc(seq: string[]): string {
  const dedup: string[] = [];
  for (const ch of seq) {
    if (dedup.length === 0 || dedup[dedup.length - 1] !== ch) {
      dedup.push(ch);
    }
  }
  return dedup.filter((c) => c !== 'ε').join('');
}

interface DuplexScenario {
  id: 'backchannel' | 'bargein';
  label: string;
  steps: {
    tLabel: string;
    userAudio: string;
    cascadeState: string;
    cascadeFault?: boolean;
    moshiUserStream: string;
    moshiSysStream: string;
    moshiTextMono: string;
  }[];
}

const DUPLEX_SCENARIOS: DuplexScenario[] = [
  {
    id: 'backchannel',
    label: 'Scenario A: User Backchannel ("mm-hmm") While AI Speaks',
    steps: [
      {
        tLabel: 't = 0.4s',
        userAudio: '(silent)',
        cascadeState: 'TTS streaming sentence #1 (speaker locked)',
        moshiUserStream: 'RVQ silence',
        moshiSysStream: 'Speaking: "First, check..."',
        moshiTextMono: '[SYS] First check',
      },
      {
        tLabel: 't = 0.8s',
        userAudio: '"mm-hmm" (short listener cue)',
        cascadeState: 'FAULT: VAD mistakes "mm-hmm" for interruption → aborts TTS & triggers 1.4s ASR+LLM reload!',
        cascadeFault: true,
        moshiUserStream: 'RVQ: "mm-hmm"',
        moshiSysStream: 'Continues smoothly: "...the DNS"',
        moshiTextMono: '[USR:backchannel] → [SYS] the DNS',
      },
      {
        tLabel: 't = 1.2s',
        userAudio: '(silent)',
        cascadeState: 'Still waiting on VAD endpointing timeout + Whisper flush...',
        cascadeFault: true,
        moshiUserStream: 'RVQ silence',
        moshiSysStream: 'Completes: "...records in console."',
        moshiTextMono: '[SYS] records in console.',
      },
    ],
  },
  {
    id: 'bargein',
    label: 'Scenario B: True Barge-In Interruption ("Stop, I meant staging!")',
    steps: [
      {
        tLabel: 't = 0.5s',
        userAudio: '(silent)',
        cascadeState: 'TTS playing production instructions...',
        moshiUserStream: 'RVQ silence',
        moshiSysStream: 'Speaking: "To restart prod..."',
        moshiTextMono: '[SYS] To restart prod',
      },
      {
        tLabel: 't = 1.0s',
        userAudio: '"Wait — staging!"',
        cascadeState: 'FAULT: Half-duplex pipeline keeps playing buffered TTS audio for 800ms before VAD cancels!',
        cascadeFault: true,
        moshiUserStream: 'RVQ: "Wait staging"',
        moshiSysStream: 'Yields in ~160ms (2 Mimi frames!)',
        moshiTextMono: '[USR:interrupt] → [STOP_SYS]',
      },
      {
        tLabel: 't = 1.3s',
        userAudio: '(waiting)',
        cascadeState: 'Whisper transcribing → LLM prefill → TTS synthesis (~1,400ms total gap)',
        cascadeFault: true,
        moshiUserStream: 'RVQ silence',
        moshiSysStream: 'Responding: "Got it, for staging..."',
        moshiTextMono: '[SYS] Got it, for staging...',
      },
    ],
  },
];

export function CtcWhisperDuplexTurnLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('ctc');
  const [wordId, setWordId] = useState<'cat' | 'see'>('see');
  const [omitBlankAtT3, setOmitBlankAtT3] = useState<boolean>(false);
  const [duplexId, setDuplexId] = useState<'backchannel' | 'bargein'>('bargein');
  const [stepIdx, setStepIdx] = useState<number>(1);
  const stageRef = useRef<HTMLDivElement>(null);

  const ctcCase = useMemo(
    () => CTC_CASES.find((c) => c.id === wordId) ?? CTC_CASES[0],
    [wordId]
  );

  const ctcAnalysis = useMemo(() => {
    const greedyPath = ctcCase.probs.map((row) => {
      let bestIdx = 0;
      for (let i = 1; i < row.length; i++) {
        if (row[i] > row[bestIdx]) bestIdx = i;
      }
      return ctcCase.vocab[bestIdx];
    });
    const modifiedPath = [...greedyPath];
    if (wordId === 'see' && omitBlankAtT3) {
      modifiedPath[2] = 'e';
    }
    const collapsed = collapseCtc(modifiedPath);
    const totalWordProb = ctcCase.validPaths.reduce((acc, p) => acc + p.prob, 0);
    const greedyProb = ctcCase.probs.reduce((acc, row, idx) => {
      const tokIdx = ctcCase.vocab.indexOf(modifiedPath[idx]);
      return acc * (row[tokIdx] ?? 0);
    }, 1);

    return { greedyPath, modifiedPath, collapsed, totalWordProb, greedyProb };
  }, [ctcCase, wordId, omitBlankAtT3]);

  const duplex = useMemo(
    () => DUPLEX_SCENARIOS.find((d) => d.id === duplexId) ?? DUPLEX_SCENARIOS[0],
    [duplexId]
  );

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [mode, wordId, omitBlankAtT3, duplexId, stepIdx, reducedMotion]);

  return (
    <CustomLab
      title="CTC Blank Alignment & Moshi Full-Duplex Turn-Taking Lab"
      badge="Chapter 10 Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${mode === 'ctc' ? 'active' : ''}`}
            onClick={() => setMode('ctc')}
          >
            <AudioWaveform size={13} /> CTC Blank &amp; Path Sum
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'duplex' ? 'active' : ''}`}
            onClick={() => setMode('duplex')}
          >
            <Radio size={13} /> Moshi Full-Duplex vs. Cascade
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setWordId('see');
              setOmitBlankAtT3(false);
              setDuplexId('bargein');
              setStepIdx(1);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        {mode === 'ctc' ? (
          <>
            <div className="step-pills">
              {CTC_CASES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`step-pill ${c.id === wordId ? 'active' : ''}`}
                  onClick={() => {
                    setWordId(c.id);
                    setOmitBlankAtT3(false);
                  }}
                >
                  {c.label}
                </button>
              ))}
              {wordId === 'see' && (
                <button
                  type="button"
                  className={`step-btn ${omitBlankAtT3 ? 'danger-active' : ''}`}
                  onClick={() => setOmitBlankAtT3((v) => !v)}
                >
                  {omitBlankAtT3 ? 'Restoring ε at t=3...' : 'Simulate Missing ε at t=3 (s e e e)'}
                </button>
              )}
            </div>

            <div className="panel-box">
              <div className="panel-box-title">
                Frame-by-Frame Emission Probabilities P(π_t | X) (4 Acoustic Frames)
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Token</th>
                    <th>Frame t=1</th>
                    <th>Frame t=2</th>
                    <th>Frame t=3</th>
                    <th>Frame t=4</th>
                  </tr>
                </thead>
                <tbody>
                  {ctcCase.vocab.map((tok, vIdx) => (
                    <tr key={tok}>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {tok}
                      </td>
                      {ctcCase.probs.map((row, tIdx) => {
                        const isSelected = ctcAnalysis.modifiedPath[tIdx] === tok;
                        return (
                          <td
                            key={`${tok}-${tIdx}`}
                            className="mono"
                            style={{
                              fontWeight: isSelected ? 700 : 400,
                              background: isSelected
                                ? omitBlankAtT3 && tIdx === 2
                                  ? 'var(--danger-soft)'
                                  : 'var(--ok-soft)'
                                : undefined,
                              color: isSelected
                                ? omitBlankAtT3 && tIdx === 2
                                  ? 'var(--danger)'
                                  : 'var(--ok)'
                                : 'var(--text-secondary)',
                            }}
                          >
                            {row[vIdx].toFixed(2)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Selected Alignment &amp; CTC Collapse B(π)</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Raw Path π</span>
                    <strong className="mono">[{ctcAnalysis.modifiedPath.join(' , ')}]</strong>
                  </div>
                  <div className="kv-row">
                    <span>Collapsed Output B(π)</span>
                    <strong
                      className="mono"
                      style={{
                        color: ctcAnalysis.collapsed === ctcCase.target ? 'var(--ok)' : 'var(--danger)',
                      }}
                    >
                      &quot;{ctcAnalysis.collapsed}&quot; (Target: &quot;{ctcCase.target}&quot;)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Single-Path Prob P(π|X)</span>
                    <strong className="mono">{(ctcAnalysis.greedyProb * 100).toFixed(1)}%</strong>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">
                  Full CTC Marginalization Sum (Valid Paths ∈ B⁻¹(&quot;{ctcCase.target}&quot;))
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.78rem' }}>
                  {ctcCase.validPaths.map((vp) => (
                    <div key={vp.path.join('')} className="kv-row">
                      <span className="mono">[{vp.path.join(' ')}]</span>
                      <strong className="mono">{(vp.prob * 100).toFixed(1)}%</strong>
                    </div>
                  ))}
                  <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.3rem' }}>
                    <strong>Total P(&quot;{ctcCase.target}&quot; | X)</strong>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      {(ctcAnalysis.totalWordProb * 100).toFixed(1)}%
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                ctcAnalysis.collapsed === ctcCase.target ? 'lab-banner--ok' : 'lab-banner--danger'
              }`}
            >
              <span style={{ fontSize: '0.82rem' }}>
                {wordId === 'see' && omitBlankAtT3
                  ? 'Without ε between the two e frames, [s, e, e, e] collapses consecutive repeats first → "se" instead of "see"! That is why ε is mandatory between repeated letters.'
                  : wordId === 'see'
                  ? 'Notice frame t=3 emits ε (0.70): CTC collapses repeats before stripping ε, so [s, e, ε, e] survives as "see"!'
                  : 'CTC sums probabilities across ALL valid alignments (including [c,a,a,t], [c,c,a,t], [c,ε,a,t]) — so total P("cat"|X) = 56.3% beats the top single path (20.2%)!'}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="step-pills">
              {DUPLEX_SCENARIOS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`step-pill ${d.id === duplexId ? 'active' : ''}`}
                  onClick={() => {
                    setDuplexId(d.id);
                    setStepIdx(0);
                  }}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="step-pills">
              {duplex.steps.map((s, idx) => (
                <button
                  key={s.tLabel}
                  type="button"
                  className={`step-pill ${idx === stepIdx ? 'active' : ''}`}
                  onClick={() => setStepIdx(idx)}
                >
                  Step {idx + 1}: {s.tLabel}
                </button>
              ))}
            </div>

            {(() => {
              const cur = duplex.steps[stepIdx] ?? duplex.steps[0];
              return (
                <div className="lab-grid-2">
                  <div
                    className="panel-box"
                    style={{
                      minWidth: 0,
                      borderColor: cur.cascadeFault ? 'var(--danger-border)' : 'var(--border)',
                      background: cur.cascadeFault ? 'var(--danger-soft)' : 'var(--bg-elevated)',
                    }}
                  >
                    <div className="panel-box-title" style={{ color: cur.cascadeFault ? 'var(--danger)' : 'var(--warn)' }}>
                      <Mic size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      Half-Duplex Cascade (VAD → Whisper → LLM → TTS)
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span>User Mic</span>
                        <strong className="mono">{cur.userAudio}</strong>
                      </div>
                      <div style={{ fontSize: '0.81rem', color: 'var(--text)' }}>{cur.cascadeState}</div>
                    </div>
                  </div>

                  <div
                    className="panel-box"
                    style={{
                      minWidth: 0,
                      borderColor: 'var(--ok-border)',
                      background: 'var(--ok-soft)',
                    }}
                  >
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      <Radio size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      Moshi Full-Duplex (Dual Mimi RVQ Streams + Inner Monologue)
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span>User RVQ Stream</span>
                        <strong className="mono">{cur.moshiUserStream}</strong>
                      </div>
                      <div className="kv-row">
                        <span>System RVQ Stream</span>
                        <strong className="mono">{cur.moshiSysStream}</strong>
                      </div>
                      <div className="kv-row">
                        <span>Inner Monologue</span>
                        <strong className="mono" style={{ color: 'var(--accent)' }}>
                          {cur.moshiTextMono}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </>
        )}
      </div>
    </CustomLab>
  );
}
