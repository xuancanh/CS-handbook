import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'markov-rate' | 'lz78-trie' | 'bwt-mtf' | 'short-vs-llm';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  questionStem: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  isOkVerdict: boolean;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'markov-rate': {
    id: 'markov-rate',
    shortLabel: '1. Markov Entropy Rate',
    title: 'i.i.d. Marginal Entropy H(X₁) vs. Markov Entropy Rate H(𝒳)',
    subtitle: 'Symmetric 2-state sticky binary stream: P(stay) = 0.90, P(flip) = 0.10',
    questionStem:
      'A symmetric 2-state Markov sensor stream stays in its current state (0→0 or 1→1) with probability p_stay = 0.90 and flips with probability 0.10, giving stationary marginal P(0) = P(1) = 0.50. What rate does i.i.d. Huffman/ANS achieve vs. the true Markov Entropy Rate H(𝒳)?',
    options: [
      { id: 'both-100', label: 'Both are 1.000 b/sym because marginal P(0)=P(1)=0.50' },
      { id: 'iid-100-markov-047', label: 'i.i.d. = 1.000 b/sym, while Markov H(𝒳) = H₂(0.10) = 0.469 b/sym' },
      { id: 'markov-010', label: 'Markov H(𝒳) = 0.100 b/sym (equals flip probability)' },
    ],
    truth: 'iid-100-markov-047',
    stepSummaries: [
      'Inspect the symmetric 2-state Markov chain (π = [0.5, 0.5]) and adjust the stay-probability slider p_stay. Predict the gap between single-symbol i.i.d. coding and true Entropy Rate H(𝒳).',
      'Compute the marginal i.i.d. entropy H(X₁): because stationary P(X=0) = P(X=1) = 0.50, any memoryless i.i.d. Huffman or ANS coder sees balanced coins and spends 1.000 bit/symbol.',
      'Now condition on the previous bit X_{t-1}: H(X_t | X_{t-1}) = π₀ H₂(0.10) + π₁ H₂(0.10) = H₂(0.10) = 0.469 bits/symbol! Only the rare 10% flip carries real surprise.',
      'Gap confirmed: i.i.d. Huffman/ANS leaves 0.531 bits/symbol (+113% excess!) of temporal correlation unexploited. Universal LZ/context coders learn P(X_t | X_{t-1}) and approach H(𝒳) = 0.469 b/sym!',
    ],
    verdictDetail:
      'i.i.d. coding is trapped at H(X₁) = 1.000 b/sym, whereas conditional Markov Entropy Rate H(𝒳) = H₂(0.10) = 0.469 b/sym (>2.1× smaller!).',
    isOkVerdict: true,
  },
  'lz78-trie': {
    id: 'lz78-trie',
    shortLabel: '2. LZ78 Parsing & Rate',
    title: 'LZ78 Distinct-Phrase Trie Parsing Without Prior Distribution P',
    subtitle: 'Input sequence S = "ABABBABABABB" (n = 12 symbols) parsed into unique phrases',
    questionStem:
      'LZ78 parses "A | B | AB | BA | BAB | ABB" greedily into the shortest unseen phrase (emitting parent index + next symbol) without knowing P. For any stationary ergodic source, what does the Ziv–Lempel theorem guarantee as n → ∞?',
    options: [
      { id: 'converges-h', label: 'limsup L̄_n ≤ H(𝒳) universally, with c(n) ≤ O(n / log n) phrases' },
      { id: 'needs-p', label: 'Requires a 2-pass Huffman header of P before achieving H(X₁)' },
      { id: 'linear-c', label: 'Phrase count c(n) grows linearly Θ(n), locking rate above 1 bit' },
    ],
    truth: 'converges-h',
    stepSummaries: [
      'Trace the LZ78 trie starting with empty root ε (index 0). Predict how phrase count c(n) and bits/symbol behave on long ergodic sequences.',
      'Parse tokens 1..3: "A" → (0, A) [idx 1]; "B" → (0, B) [idx 2]; next unseen after "A" is "AB" → (1, B) [idx 3]. Every new phrase extends an existing trie leaf by 1 symbol!',
      'Parse tokens 4..6: "BA" → (2, A) [idx 4]; "BAB" → (4, B) [idx 5]; "ABB" → (3, B) [idx 6]. Because all phrases are strictly distinct, c(n) ≤ n / log₂ n!',
      'Ziv’s Inequality bounds c(n)·log₂ c(n) ≤ −log₂ P_k(X₁ⁿ) + O(n / log log n), proving LZ78 asymptotically matches H(𝒳) for EVERY ergodic source without knowing P!',
    ],
    verdictDetail:
      'Distinct-phrase parsing forces c(n) ≤ O(n / log n), proving universal convergence limsup L̄_n ≤ H(𝒳) with zero prior distribution P!',
    isOkVerdict: true,
  },
  'bwt-mtf': {
    id: 'bwt-mtf',
    shortLabel: '3. BWT + MTF Clustering',
    title: 'Burrows–Wheeler Transform (BWT) + Move-to-Front (MTF) Context Grouping',
    subtitle: 'Reversible block-sorting of "BANANA$" (sentinel-last A < B < N < $)',
    questionStem:
      'Sorting all cyclic rotations of "BANANA$" (with EOF sentinel "$" sorting last: A < B < N < $) puts the last column L = "BNN$AAA" next to sorted prefixes. Why can the decoder invert L back to "BANANA$" without storing the permutation table, and why does MTF follow BWT?',
    options: [
      { id: 'lf-plus-mtf', label: 'LF-mapping preserves relative order of identical chars; MTF collapses runs to 0s' },
      { id: 'hash-bruteforce', label: 'Decoder brute-forces all n! permutations until CRC matches' },
      { id: 'bwt-drops-vowels', label: 'BWT drops repeated vowels and stores a separate Markov table' },
    ],
    truth: 'lf-plus-mtf',
    stepSummaries: [
      'Inspect the 7 cyclic rotations of "BANANA$" under sentinel-last order (A < B < N < $). Predict how BWT achieves lossless reversibility and prepares the stream for entropy coding.',
      'Sort all 7 rotations lexicographically by their right-context prefix F (first column "AAABNN$") and read the last column L = "BNN$AAA" plus primary index 3.',
      'Notice the clustering: all three "A"s that preceded "N" or "$" now sit adjacently at the end of L ("AAA")! Applying Move-to-Front (MTF) from [A, B, N, $] turns runs into zeros: [1, 2, 0, 3, 3, 0, 0].',
      'LF-Mapping Theorem: the k-th "A" in L is the EXACT same character occurrence as the k-th "A" in F! Walking from primary index 3 reconstructs "BANANA$" in O(n) time, while MTF+RLE0+ANS crushes the clustered zeros!',
    ],
    verdictDetail:
      'BWT groups identical right-contexts into contiguous runs (L="BNN$AAA", idx=3), MTF converts runs into 0s ([1,2,0,3,3,0,0]), and LF-mapping inverts in O(n)!',
    isOkVerdict: true,
  },
  'short-vs-llm': {
    id: 'short-vs-llm',
    shortLabel: '4. Short-Block & LLM BPB',
    title: 'Finite-Window Warmup Lag vs. zstd --train & 2024 LLM Compression',
    subtitle: 'Comparing Bits Per Byte (BPB) across 400 B JSON telemetry vs. 10 MB English corpus',
    questionStem:
      'Standard gzip/zstd struggle on isolated 400-byte JSON RPC frames, whereas pre-trained zstd dictionaries and LLM-driven Arithmetic Coding (Delétang et al., ICLR 2024) slash BPB dramatically. Why?',
    options: [
      { id: 'prior-context', label: 'Standard LZ starts cold (O(1/log n) lag); dicts & LLMs inject prior context' },
      { id: 'llm-lossy', label: 'LLM compression drops stop-words lossily to reach <1.0 BPB' },
      { id: 'gzip-faster-bpb', label: 'gzip matches LLM BPB once frame headers are stripped' },
    ],
    truth: 'prior-context',
    stepSummaries: [
      'Compare isolated 400-byte JSON telemetry against a 10 MB English corpus across raw UTF-8, gzip, zstd, zstd --train, and LLM Arithmetic Coding (Chinchilla 70B / ts_zip).',
      'On 400 B JSON, cold gzip/zstd pay frame headers and O(1/log n) dictionary warmup (~5.2 BPB). Pre-seeding a 112 KiB zstd --train dictionary gives instant prefix hits (~2.1 BPB)!',
      'On 10 MB English text, zstd hits ~2.3 BPB. Feeding Transformer next-token logits P_θ(x_t | x_<t) into Arithmetic Coding (Delétang et al., ICLR 2024) captures long-range syntax & semantics (~0.7–1.0 BPB)!',
      'Staff Production Rule: use zstd --train for sub-4 KiB microservice telemetry (GB/s CPU speed), and treat LLM BPB (cross-entropy bits / UTF-8 bytes) as the true tokenizer-free compression benchmark!',
    ],
    verdictDetail:
      'Warmup lag hurts cold LZ on short frames (solved by zstd --train); LLM Arithmetic Coding reaches ~0.7–1.0 BPB on text by modeling deep context P_θ(x_t | x_<t)!',
    isOkVerdict: false,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Mechanism / Build',
  '3. Bounds & Transform',
  '4. Verdict & Proof',
] as const;

const BWT_ROWS_UNSORTED = [
  { rot: 'BANANA$', idx: 0 },
  { rot: 'ANANA$B', idx: 1 },
  { rot: 'NANA$BA', idx: 2 },
  { rot: 'ANA$BAN', idx: 3 },
  { rot: 'NA$BANA', idx: 4 },
  { rot: 'A$BANAN', idx: 5 },
  { rot: '$BANANA', idx: 6 },
] as const;

const BWT_ROWS_SORTED = [
  { rot: 'ANANA$B', f: 'A', l: 'B', origIdx: 1 },
  { rot: 'ANA$BAN', f: 'A', l: 'N', origIdx: 3 },
  { rot: 'A$BANAN', f: 'A', l: 'N', origIdx: 5 },
  { rot: 'BANANA$', f: 'B', l: '$', origIdx: 0 },
  { rot: 'NANA$BA', f: 'N', l: 'A', origIdx: 2 },
  { rot: 'NA$BANA', f: 'N', l: 'A', origIdx: 4 },
  { rot: '$BANANA', f: '$', l: 'A', origIdx: 6 },
] as const;

function sampleStickyRun(pStay: number): string {
  if (pStay >= 0.94) return '00000000000011111111111';
  if (pStay >= 0.84) return '00000000011111111100000';
  if (pStay >= 0.68) return '00011100001100011110011';
  return '01001101011010010101101';
}

function binaryEntropy(p: number): number {
  if (p <= 0 || p >= 1) return 0;
  return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}

export function EntropyRateUniversalLzLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('markov-rate');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [pStay, setPStay] = useState<number>(0.9);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.lz-lab-anim',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, pStay, reducedMotion] }
  );

  const showStep1 = step >= 1;
  const showStep2 = step >= 2;
  const showVerdict = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptionLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';

  const pFlip = 1 - pStay;
  const hMarkov = binaryEntropy(pFlip);
  const hMarginal = 1.0;
  const compressionRatio = hMarkov > 0.001 ? hMarginal / hMarkov : 99;

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Interactive Lab: Markov Entropy Rate, LZ78 Parsing, BWT+MTF & LLM Compression"
      badge="Step-0 POE · Universal Coding"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
              setPStay(0.9);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector */}
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Navigation Pills */}
        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Prediction Prompt */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.83rem', fontWeight: 600, color: 'var(--text)' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                marginRight: '0.15rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Slider for Preset 1 */}
        {presetId === 'markov-rate' && (
          <div
            className="panel-box"
            style={{
              padding: '0.45rem 0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              flexWrap: 'wrap',
            }}
          >
            <label
              htmlFor="markov-pstay-slider"
              className="mono"
              style={{ fontSize: '0.76rem', color: 'var(--text)', fontWeight: 600 }}
            >
              Interactive Persistence p_stay = {pStay.toFixed(2)} (flip p_flip = {pFlip.toFixed(2)})
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flex: '1 1 220px', maxWidth: 340 }}>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>0.50</span>
              <input
                id="markov-pstay-slider"
                type="range"
                min={0.5}
                max={0.98}
                step={0.02}
                value={pStay}
                onChange={(e) => setPStay(parseFloat(e.target.value))}
                style={{ flex: 1, accentColor: 'var(--accent)' }}
              />
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>0.98</span>
            </div>
          </div>
        )}

        {/* Visualization Stage */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.subtitle}
            </span>
          </div>

          <svg
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {/* PRESET 1: MARKOV ENTROPY RATE */}
            {presetId === 'markov-rate' && (
              <g>
                <defs>
                  <marker id="mk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                </defs>
                {/* Left Panel: 2-State Chain */}
                <rect x="12" y="10" width="380" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="26" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  Symmetric 2-State Markov Source (π = [0.5, 0.5])
                </text>

                {/* Self loops */}
                <path d="M 92 102 C 52 54, 132 54, 114 102" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mk-arr)" />
                <text x="98" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  stay: {pStay.toFixed(2)}
                </text>

                <path d="M 294 102 C 254 54, 334 54, 316 102" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mk-arr)" />
                <text x="300" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  stay: {pStay.toFixed(2)}
                </text>

                {/* Cross edges */}
                <path d="M 130 116 Q 202 88 274 116" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#mk-arr)" />
                <text x="202" y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  flip: {pFlip.toFixed(2)}
                </text>
                <path d="M 274 142 Q 202 170 130 142" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#mk-arr)" />
                <text x="202" y="168" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  flip: {pFlip.toFixed(2)}
                </text>

                {/* States */}
                <circle cx="102" cy="128" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
                <text x="102" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  S=0
                </text>

                <circle cx="302" cy="128" r="24" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
                <text x="302" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  S=1
                </text>

                {/* Sample output strip */}
                <rect x="26" y="190" width="352" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="40" y="209" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Typical Run (p_stay={pStay.toFixed(2)}): {sampleStickyRun(pStay)}
                </text>
                <text x="40" y="227" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Marginal count: 50% zeros, 50% ones | Avg run: {(1 / pFlip).toFixed(1)} bits
                </text>

                {/* Right Panel: Bitrate Comparison */}
                <rect x="408" y="10" width="400" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="424" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  Bitrate Comparison (bits / symbol)
                </text>

                {/* Bar 1: i.i.d. Huffman/ANS */}
                <text x="424" y="64" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  1. i.i.d. Huffman/ANS: H(X₁) = 1.000 b/sym
                </text>
                <rect x="424" y="72" width="356" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                <rect
                  x="424"
                  y="72"
                  width={showStep1 ? 330 : 20}
                  height="24"
                  rx="4"
                  fill="var(--danger-soft)"
                  stroke="var(--danger)"
                  strokeWidth="1.6"
                />
                {showStep1 && (
                  <text x="436" y="88" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    1.000 bit/sym (ignores Xₜ = Xₜ₋₁ correlation!)
                  </text>
                )}

                {/* Bar 2: Markov Entropy Rate */}
                <text x="424" y="126" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  2. Markov Rate H(𝒳) = H₂({pFlip.toFixed(2)}) = {hMarkov.toFixed(3)} b/sym
                </text>
                <rect x="424" y="134" width="356" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                <rect
                  x="424"
                  y="134"
                  width={showStep2 ? Math.max(12, hMarkov * 330) : 20}
                  height="24"
                  rx="4"
                  className={showStep2 ? 'lz-lab-anim' : undefined}
                  fill="var(--ok-soft)"
                  stroke="var(--ok)"
                  strokeWidth="1.6"
                />
                {showStep2 && (() => {
                  const markovBarW = Math.max(12, hMarkov * 330);
                  const labelInside = markovBarW >= 185;
                  return (
                    <text
                      x={labelInside ? 436 : 432 + markovBarW}
                      y="150"
                      fontSize="8.4"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--ok)"
                    >
                      {hMarkov.toFixed(3)} b/sym ({compressionRatio.toFixed(2)}× smaller!)
                    </text>
                  );
                })()}

                {/* Bottom summary */}
                <rect x="424" y="176" width="368" height="64" rx="6" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                <text x="438" y="196" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showVerdict
                    ? `Redundancy Gap = H(X₁) − H(𝒳) = ${(1 - hMarkov).toFixed(3)} b/sym`
                    : 'Formal Identity: H(𝒳) = lim H(X_n | X_{n-1})'}
                </text>
                <text x="438" y="214" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showVerdict
                    ? `Typical set shrinks: 2^(n·1.00) → 2^(n·${hMarkov.toFixed(3)})!`
                    : 'Conditioning on 1 prior symbol removes all memory lag.'}
                </text>
                <text x="438" y="230" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showVerdict
                    ? 'LZ77/LZ78 & context models capture this without knowing P!'
                    : 'Move slider above to test p_stay ∈ [0.50, 0.98].'}
                </text>
              </g>
            )}

            {/* PRESET 2: LZ78 TRIE & PARSING */}
            {presetId === 'lz78-trie' && (
              <g>
                {/* Left: Phrase Table */}
                <rect x="12" y="10" width="414" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="26" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  LZ78 Greedy Distinct-Phrase Parsing: &quot;ABABBABABABB&quot;
                </text>

                {[
                  { id: 1, phrase: 'A', token: '(0, A)', bits: '0 + 1 = 1b', show: showStep1 },
                  { id: 2, phrase: 'B', token: '(0, B)', bits: '1 + 1 = 2b', show: showStep1 },
                  { id: 3, phrase: 'AB', token: '(1, B)', bits: '2 + 1 = 3b', show: showStep1 },
                  { id: 4, phrase: 'BA', token: '(2, A)', bits: '2 + 1 = 3b', show: showStep2 },
                  { id: 5, phrase: 'BAB', token: '(4, B)', bits: '3 + 1 = 4b', show: showStep2 },
                  { id: 6, phrase: 'ABB', token: '(3, B)', bits: '3 + 1 = 4b', show: showStep2 },
                ].map((row, i) => {
                  const y = 44 + i * 33;
                  return (
                    <g key={row.id}>
                      <rect
                        x="26"
                        y={y}
                        width="386"
                        height="27"
                        rx="5"
                        className={row.show ? 'lz-lab-anim' : undefined}
                        fill={row.show ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
                        stroke={row.show ? 'var(--accent-border)' : 'var(--border)'}
                      />
                      <text x="38" y={y + 17} fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill={row.show ? 'var(--accent)' : 'var(--text-muted)'}>
                        idx {row.id}:
                      </text>
                      <text x="92" y={y + 17} fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill={row.show ? 'var(--text)' : 'var(--text-muted)'}>
                        {row.show ? `"${row.phrase}"` : '"?"'}
                      </text>
                      <text x="180" y={y + 17} fontSize="8.3" fontFamily="var(--font-mono)" fill={row.show ? 'var(--ok)' : 'var(--text-muted)'}>
                        {row.show ? `emit ${row.token}` : 'emit (?, ?)'}
                      </text>
                      <text x="296" y={y + 17} fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {row.show ? row.bits : 'pending'}
                      </text>
                    </g>
                  );
                })}

                {/* Right: Trie + Bound */}
                <rect x="440" y="10" width="368" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="456" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  Explicit Prefix Trie &amp; Universality Bound
                </text>

                {/* Root 0 */}
                <circle cx="624" cy="58" r="14" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
                <text x="624" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0:ε</text>

                {showStep1 && (
                  <g className="lz-lab-anim">
                    <line x1="612" y1="68" x2="540" y2="104" stroke="var(--accent)" strokeWidth="1.8" />
                    <line x1="636" y1="68" x2="708" y2="104" stroke="var(--teal)" strokeWidth="1.8" />
                    <rect x="506" y="104" width="68" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
                    <text x="540" y="120" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">1:A</text>
                    <rect x="674" y="104" width="68" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
                    <text x="708" y="120" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">2:B</text>

                    <line x1="540" y1="128" x2="540" y2="154" stroke="var(--accent)" strokeWidth="1.6" />
                    <rect x="502" y="154" width="76" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
                    <text x="540" y="170" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">3:AB</text>
                  </g>
                )}

                {showStep2 && (
                  <g className="lz-lab-anim">
                    <line x1="708" y1="128" x2="708" y2="154" stroke="var(--teal)" strokeWidth="1.6" />
                    <rect x="670" y="154" width="76" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
                    <text x="708" y="170" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">4:BA</text>

                    <line x1="708" y1="178" x2="708" y2="196" stroke="var(--purple)" strokeWidth="1.6" />
                    <rect x="666" y="196" width="84" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
                    <text x="708" y="212" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">5:BAB</text>

                    <line x1="540" y1="178" x2="540" y2="196" stroke="var(--purple)" strokeWidth="1.6" />
                    <rect x="498" y="196" width="84" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
                    <text x="540" y="212" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">6:ABB</text>
                  </g>
                )}

                <rect x="456" y="224" width="336" height="22" rx="4" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                <text x="624" y="239" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showVerdict
                    ? 'c(n) ≤ n / log₂ n ⇒ limsup L̄_n ≤ H(𝒳) without knowing P!'
                    : 'Distinct phrases force trie depth to grow logarithmically'}
                </text>
              </g>
            )}

            {/* PRESET 3: BWT + MTF */}
            {presetId === 'bwt-mtf' && (
              <g>
                {/* Left: Cyclic Rotations */}
                <rect x="12" y="10" width="424" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="26" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  {showStep1 ? 'Sorted Cyclic Rotations (F = First, L = Last)' : '7 Cyclic Rotations of "BANANA$"'}
                </text>

                {(showStep1 ? BWT_ROWS_SORTED : BWT_ROWS_UNSORTED).map((row, idx) => {
                  const y = 42 + idx * 29;
                  const isSorted = showStep1;
                  const rot = row.rot;
                  const isOriginal = rot === 'BANANA$';
                  return (
                    <g key={rot}>
                      <rect
                        x="26"
                        y={y}
                        width="396"
                        height="24"
                        rx="4"
                        fill={isSorted && isOriginal ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                        stroke={isSorted && isOriginal ? 'var(--accent)' : 'var(--border)'}
                      />
                      <text x="38" y={y + 16} fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        row {idx}:
                      </text>
                      <text x="90" y={y + 16} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {rot.slice(0, -1)}
                      </text>
                      <text
                        x="146"
                        y={y + 16}
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={isSorted ? 'var(--ok)' : 'var(--text-secondary)'}
                      >
                        L={rot.slice(-1)}
                      </text>
                      <text x="194" y={y + 16} fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {isSorted
                          ? isOriginal
                            ? '← primary idx = 3'
                            : `context "${rot.slice(0, 3)}..."`
                          : 'unsorted rotation'}
                      </text>
                    </g>
                  );
                })}

                {/* Right: MTF & LF Inversion */}
                <rect x="450" y="10" width="358" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="466" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  Context Clustering → Move-to-Front (MTF)
                </text>

                <rect x="466" y="46" width="326" height="58" rx="6" fill="var(--bg-elevated)" stroke={showStep1 ? 'var(--ok-border)' : 'var(--border)'} />
                <text x="480" y="65" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  1. BWT Output L = {showStep1 ? '"BNN$AAA" (idx=3)' : 'pending sort...'}
                </text>
                <text x="480" y="83" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Sentinel-last order (A &lt; B &lt; N &lt; $) clusters &quot;AAA&quot;!
                </text>

                <rect x="466" y="114" width="326" height="60" rx="6" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--purple-border)' : 'var(--border)'} />
                <text x="480" y="133" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  2. MTF List [A B N $] → Indices:
                </text>
                <text x="480" y="151" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep2 ? '[1, 2, 0, 3, 3, 0, 0]  (runs → 0s!)' : 'Wait for Step 3 MTF pass...'}
                </text>

                <rect x="466" y="184" width="326" height="56" rx="6" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--accent)' : 'var(--border)'} />
                <text x="480" y="203" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  3. LF-Mapping O(n) Inversion:
                </text>
                <text x="480" y="221" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showVerdict
                    ? 'k-th char in L == k-th char in F ⇒ exact decode!'
                    : 'Rank of each char in L matches rank in F.'}
                </text>
              </g>
            )}

            {/* PRESET 4: SHORT-BLOCK LAG vs LLM COMPRESSION */}
            {presetId === 'short-vs-llm' && (
              <g>
                <rect x="12" y="10" width="796" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  Bits Per Byte (BPB = Compressed Bits / UTF-8 Bytes) — Lower Is Better
                </text>

                {[
                  {
                    label: 'Raw UTF-8 Baseline (uncompressed)',
                    bpb: 8.0,
                    maxW: 440,
                    tone: 'var(--text-muted)',
                    fill: 'var(--bg-elevated)',
                    show: true,
                    note: '8.00 BPB',
                  },
                  {
                    label: '400 B JSON Frame — Cold gzip / zstd',
                    bpb: 5.2,
                    maxW: 440,
                    tone: 'var(--danger)',
                    fill: 'var(--danger-soft)',
                    show: showStep1,
                    note: '5.20 BPB (header + warmup lag)',
                  },
                  {
                    label: '400 B JSON Frame — zstd --train 112KB Dict',
                    bpb: 2.1,
                    maxW: 440,
                    tone: 'var(--ok)',
                    fill: 'var(--ok-soft)',
                    show: showStep1,
                    note: '2.10 BPB (2.5× win at GB/s!)',
                  },
                  {
                    label: '10 MB English Text — zstd -19 (LZ77+FSE)',
                    bpb: 2.3,
                    maxW: 440,
                    tone: 'var(--warn)',
                    fill: 'var(--warn-soft)',
                    show: showStep2,
                    note: '2.30 BPB (window matches)',
                  },
                  {
                    label: '10 MB English Text — LLM + Arith (ICLR 2024)',
                    bpb: 0.78,
                    maxW: 440,
                    tone: 'var(--accent)',
                    fill: 'var(--accent-soft)',
                    show: showStep2,
                    note: '0.78 BPB (Delétang et al. SOTA!)',
                  },
                ].map((row, idx) => {
                  const y = 46 + idx * 38;
                  const barW = (row.bpb / 8.0) * row.maxW;
                  return (
                    <g key={row.label}>
                      <text x="28" y={y + 16} fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {row.label}
                      </text>
                      <rect x="330" y={y + 3} width="460" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                      {row.show && (
                        <g className="lz-lab-anim">
                          <rect x="330" y={y + 3} width={barW} height="20" rx="4" fill={row.fill} stroke={row.tone} strokeWidth="1.5" />
                          <text
                            x={barW > 180 ? 340 : 338 + barW}
                            y={y + 16}
                            fontSize="8.1"
                            fontWeight="700"
                            fontFamily="var(--font-mono)"
                            fill={row.tone}
                          >
                            {row.note}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.isOkVerdict && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !preset.isOkVerdict && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction ("${chosenOptionLabel}") differed`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
