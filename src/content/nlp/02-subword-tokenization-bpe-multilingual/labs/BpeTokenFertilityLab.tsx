import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, RotateCcw, Globe2, Layers } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface CorpusWord {
  tokens: string[];
  freq: number;
}

const INITIAL_CORPUS: { word: string; freq: number }[] = [
  { word: 'low</w>', freq: 5 },
  { word: 'lower</w>', freq: 2 },
  { word: 'newest</w>', freq: 6 },
  { word: 'widest</w>', freq: 3 },
];

function splitWordInitial(word: string): string[] {
  if (word.endsWith('</w>')) {
    const stem = word.slice(0, -4);
    return [...stem.split(''), '</w>'];
  }
  return word.split('');
}

interface BpeStepState {
  step: number;
  mergedPair: [string, string] | null;
  mergedToken: string | null;
  topPairs: { pair: string; count: number }[];
  corpus: CorpusWord[];
  vocab: string[];
}

function buildBpeTrace(maxMerges: number): BpeStepState[] {
  let corpus: CorpusWord[] = INITIAL_CORPUS.map((item) => ({
    tokens: splitWordInitial(item.word),
    freq: item.freq,
  }));

  const vocabSet = new Set<string>();
  for (const row of corpus) {
    for (const t of row.tokens) vocabSet.add(t);
  }

  const getPairCounts = (c: CorpusWord[]) => {
    const counts = new Map<string, { a: string; b: string; count: number }>();
    for (const row of c) {
      for (let i = 0; i < row.tokens.length - 1; i++) {
        const a = row.tokens[i];
        const b = row.tokens[i + 1];
        const key = `${a}\t${b}`;
        const prev = counts.get(key);
        counts.set(key, { a, b, count: (prev?.count ?? 0) + row.freq });
      }
    }
    return Array.from(counts.values()).sort(
      (x, y) => y.count - x.count || `${x.a}${x.b}`.localeCompare(`${y.a}${y.b}`)
    );
  };

  const trace: BpeStepState[] = [
    {
      step: 0,
      mergedPair: null,
      mergedToken: null,
      topPairs: getPairCounts(corpus)
        .slice(0, 5)
        .map((p) => ({ pair: `${p.a} + ${p.b}`, count: p.count })),
      corpus: corpus.map((r) => ({ ...r, tokens: [...r.tokens] })),
      vocab: Array.from(vocabSet).sort(),
    },
  ];

  for (let m = 1; m <= maxMerges; m++) {
    const ranked = getPairCounts(corpus);
    if (ranked.length === 0) break;
    const winner = ranked[0];
    const merged = `${winner.a}${winner.b}`;
    vocabSet.add(merged);

    corpus = corpus.map((row) => {
      const next: string[] = [];
      let i = 0;
      while (i < row.tokens.length) {
        if (i < row.tokens.length - 1 && row.tokens[i] === winner.a && row.tokens[i + 1] === winner.b) {
          next.push(merged);
          i += 2;
        } else {
          next.push(row.tokens[i]);
          i += 1;
        }
      }
      return { freq: row.freq, tokens: next };
    });

    trace.push({
      step: m,
      mergedPair: [winner.a, winner.b],
      mergedToken: merged,
      topPairs: getPairCounts(corpus)
        .slice(0, 5)
        .map((p) => ({ pair: `${p.a} + ${p.b}`, count: p.count })),
      corpus: corpus.map((r) => ({ ...r, tokens: [...r.tokens] })),
      vocab: Array.from(vocabSet).sort(),
    });
  }

  return trace;
}

function applyLearnedMerges(word: string, merges: [string, string][]): string[] {
  let tokens = [...word.split(''), '</w>'];
  for (const [a, b] of merges) {
    const next: string[] = [];
    let i = 0;
    while (i < tokens.length) {
      if (i < tokens.length - 1 && tokens[i] === a && tokens[i + 1] === b) {
        next.push(`${a}${b}`);
        i += 2;
      } else {
        next.push(tokens[i]);
        i += 1;
      }
    }
    tokens = next;
  }
  return tokens;
}

interface LanguageSample {
  id: string;
  language: string;
  sample: string;
  words: number;
  utf8Bytes: number;
  tokens32k: number; // e.g., legacy LLaMA-2 32k BPE
  tokens128k: number; // e.g., modern 128k/200k BBPE
  bltPatches: number; // Entropy-based BLT patches
  exampleSplits128k: string[];
}

const LANGUAGE_SAMPLES: LanguageSample[] = [
  {
    id: 'en',
    language: 'English (Latin ASCII)',
    sample: 'The tokenizer compresses frequent English words.',
    words: 6,
    utf8Bytes: 50,
    tokens32k: 8,
    tokens128k: 7,
    bltPatches: 8,
    exampleSplits128k: ['The', ' token', 'izer', ' compresses', ' frequent', ' English', ' words.'],
  },
  {
    id: 'vi',
    language: 'Vietnamese (Latin + Diacritics)',
    sample: 'Bộ tách từ nén văn bản tiếng Việt.',
    words: 8,
    utf8Bytes: 44,
    tokens32k: 26,
    tokens128k: 12,
    bltPatches: 10,
    exampleSplits128k: ['B', 'ộ', ' t', 'ách', ' t', 'ừ', ' n', 'én', ' văn', ' bản', ' tiếng', ' Việt.'],
  },
  {
    id: 'ja',
    language: 'Japanese (Kanji + Kana)',
    sample: 'トークナイザーは頻出語を圧縮します。',
    words: 6,
    utf8Bytes: 54,
    tokens32k: 29,
    tokens128k: 13,
    bltPatches: 11,
    exampleSplits128k: ['トー', 'ク', 'ナイ', 'ザー', 'は', '頻', '出', '語', 'を', '圧', '縮', 'します', '。'],
  },
  {
    id: 'hi',
    language: 'Hindi (Devanagari)',
    sample: 'टोकनाइज़र सामान्य शब्दों को संपीड़ित करता है।',
    words: 7,
    utf8Bytes: 121,
    tokens32k: 76,
    tokens128k: 28,
    bltPatches: 14,
    exampleSplits128k: ['टो', 'क', 'ना', 'इ', 'ज़', 'र', ' सा', 'मा', 'न्य', ' शब्', 'दों', ' ... (28 total)'],
  },
];

export function BpeTokenFertilityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'bpe' | 'fertility'>('bpe');
  const [mergeStep, setMergeStep] = useState<number>(0);
  const [selectedLangId, setSelectedLangId] = useState<string>('hi');
  const [testWord, setTestWord] = useState<string>('lowest');
  const stageRef = useRef<HTMLDivElement>(null);

  const trace = useMemo(() => buildBpeTrace(8), []);
  const current = trace[mergeStep] ?? trace[0];

  const learnedMergesUpToStep = useMemo(() => {
    const out: [string, string][] = [];
    for (let i = 1; i <= mergeStep; i++) {
      const m = trace[i]?.mergedPair;
      if (m) out.push(m);
    }
    return out;
  }, [trace, mergeStep]);

  const encodedTest = useMemo(
    () => applyLearnedMerges(testWord.trim().toLowerCase() || 'lowest', learnedMergesUpToStep),
    [testWord, learnedMergesUpToStep]
  );

  const lang = LANGUAGE_SAMPLES.find((l) => l.id === selectedLangId) ?? LANGUAGE_SAMPLES[0];
  const enRef = LANGUAGE_SAMPLES[0];

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.78, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
  }, [tab, mergeStep, selectedLangId, reducedMotion]);

  return (
    <CustomLab
      title="BPE Merge Trainer & Cross-Script Fertility Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'bpe' ? 'active' : ''}`}
            onClick={() => setTab('bpe')}
          >
            <Layers size={13} /> BPE Merge Trace
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'fertility' ? 'active' : ''}`}
            onClick={() => setTab('fertility')}
          >
            <Globe2 size={13} /> Cross-Script Fertility
          </button>
        </div>
      }
    >
      <div ref={stageRef}>
        {tab === 'bpe' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="lab-banner">
              <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                {current.step === 0
                  ? 'Step 0: Character + </w> boundary initialization'
                  : `Merge #${current.step}: "${current.mergedPair?.[0]}" + "${current.mergedPair?.[1]}" → "${current.mergedToken}"`}
              </div>
              <div className="prim-controls">
                <button
                  type="button"
                  className="step-btn"
                  disabled={mergeStep === 0}
                  onClick={() => setMergeStep((s) => Math.max(0, s - 1))}
                >
                  <ChevronLeft size={13} /> Prev
                </button>
                <span className="slide-counter">
                  {mergeStep} / {trace.length - 1}
                </span>
                <button
                  type="button"
                  className="step-btn primary"
                  disabled={mergeStep === trace.length - 1}
                  onClick={() => setMergeStep((s) => Math.min(trace.length - 1, s + 1))}
                >
                  Merge Next <ChevronRight size={13} />
                </button>
                <button type="button" className="step-btn" onClick={() => setMergeStep(0)}>
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Training Corpus Token State</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {current.corpus.map((row, rIdx) => (
                    <div
                      key={rIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        padding: '0.4rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        background: 'var(--bg-subtle)',
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem' }}>
                        {row.tokens.map((tok, tIdx) => (
                          <span
                            key={tIdx}
                            className="mono"
                            style={{
                              fontSize: '0.76rem',
                              padding: '0.12rem 0.36rem',
                              borderRadius: 'var(--radius-xs)',
                              border: `1px solid ${
                                tok === current.mergedToken ? 'var(--ok)' : 'var(--border-strong)'
                              }`,
                              background:
                                tok === current.mergedToken ? 'var(--ok-soft)' : 'var(--bg-elevated)',
                              color: tok === current.mergedToken ? 'var(--ok)' : 'var(--text)',
                              fontWeight: tok === current.mergedToken ? 700 : 500,
                            }}
                          >
                            {tok}
                          </span>
                        ))}
                      </div>
                      <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        ×{row.freq}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Next Candidate Pair Frequencies</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', marginBottom: '0.65rem' }}>
                  {current.topPairs.map((p, idx) => (
                    <div
                      key={p.pair}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '0.28rem 0.5rem',
                        borderRadius: 'var(--radius-xs)',
                        background: idx === 0 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                        border: `1px solid ${idx === 0 ? 'var(--accent-border)' : 'transparent'}`,
                        fontSize: '0.76rem',
                      }}
                    >
                      <span className="mono">{p.pair}</span>
                      <strong className="mono" style={{ color: idx === 0 ? 'var(--accent)' : 'var(--text)' }}>
                        freq = {p.count} {idx === 0 ? '← next winner' : ''}
                      </strong>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.55rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 650, marginBottom: '0.35rem' }}>
                    Test Inference (Rank-Ordered Merge Replay):
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    {['lowest', 'newer', 'widest'].map((w) => (
                      <button
                        key={w}
                        type="button"
                        className={`step-pill ${testWord === w ? 'active' : ''}`}
                        onClick={() => setTestWord(w)}
                      >
                        {w}
                      </button>
                    ))}
                    <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--purple)' }}>
                      → [{encodedTest.join(' | ')}]
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {LANGUAGE_SAMPLES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className={`step-pill ${selectedLangId === l.id ? 'active' : ''}`}
                  onClick={() => setSelectedLangId(l.id)}
                >
                  {l.language}
                </button>
              ))}
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Sample Sentence &amp; 128k Byte-Level BPE Segmentation</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.45rem' }}>{lang.sample}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                {lang.exampleSplits128k.map((tok, i) => (
                  <span
                    key={i}
                    className="mono"
                    style={{
                      fontSize: '0.75rem',
                      padding: '0.15rem 0.4rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--accent-border)',
                      background: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {tok}
                  </span>
                ))}
              </div>
            </div>

            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">Legacy 32k BPE</div>
                <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--danger)' }}>
                  {lang.tokens32k} tokens
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Fertility: <strong>{(lang.tokens32k / lang.words).toFixed(2)}</strong> tok/word
                  <br />
                  Token Tax vs. EN: <strong>{(lang.tokens32k / enRef.tokens32k).toFixed(1)}×</strong>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Modern 128k BBPE</div>
                <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--warn)' }}>
                  {lang.tokens128k} tokens
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Fertility: <strong>{(lang.tokens128k / lang.words).toFixed(2)}</strong> tok/word
                  <br />
                  Token Tax vs. EN: <strong>{(lang.tokens128k / enRef.tokens128k).toFixed(1)}×</strong>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Byte Latent Transformer (BLT)</div>
                <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--ok)' }}>
                  {lang.bltPatches} dynamic patches
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Raw UTF-8 bytes: <strong>{lang.utf8Bytes} B</strong>
                  <br />
                  Entropy Tax vs. EN: <strong>{(lang.bltPatches / enRef.bltPatches).toFixed(2)}×</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
