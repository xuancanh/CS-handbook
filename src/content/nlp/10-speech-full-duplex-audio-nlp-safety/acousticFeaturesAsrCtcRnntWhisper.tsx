import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function SpeechToMelMfccSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Acoustic feature pipeline from 16kHz speech waveform to 25ms overlapping frames, log-Mel spectrogram, and MFCC vocal-tract envelope"
    >
      <defs>
        <marker id="spArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="792" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        From Raw Speech Waveform to Linguistic Acoustic Features (Mel-Spectrogram → MFCC)
      </text>

      {[
        {
          x: 28,
          w: 162,
          title: '1. 16 kHz Waveform',
          l1: '16,000 samples/sec',
          l2: '25ms window / 10ms hop',
          l3: '100 frames/sec',
          tone: 'accent',
        },
        {
          x: 218,
          w: 186,
          title: '2. Log-Mel Filterbank',
          l1: '80 human-ear Mel bands',
          l2: 'Log-pitch spacing + log E',
          l3: 'Used by Whisper / ASR!',
          tone: 'ok',
        },
        {
          x: 432,
          w: 186,
          title: '3. DCT → 13 MFCCs',
          l1: 'Decorrelates Mel bands',
          l2: 'Low coeffs = vocal tract',
          l3: 'Drops pitch harmonic ripples',
          tone: 'purple',
        },
        {
          x: 646,
          w: 146,
          title: '4. Phoneme Cues',
          l1: 'Formants F1, F2, F3',
          l2: 'Fricative hiss (>4kHz)',
          l3: 'Input to ASR Encoder',
          tone: 'teal',
        },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x} y="56" width={b.w} height="106" rx="8" fill={`var(--${b.tone}-soft)`} stroke={`var(--${b.tone})`} strokeWidth="1.5" />
          <text x={b.x + b.w / 2} y="78" textAnchor="middle" fontSize="9.3" fontWeight="700" fill={`var(--${b.tone})`}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y="102" textAnchor="middle" fontSize="8.2" fill="var(--text)">
            {b.l1}
          </text>
          <text x={b.x + b.w / 2} y="121" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
            {b.l2}
          </text>
          <text x={b.x + b.w / 2} y="140" textAnchor="middle" fontSize="8" fontWeight="700" fill={`var(--${b.tone})`}>
            {b.l3}
          </text>
          {i < 3 && (
            <line
              x1={b.x + b.w}
              y1="109"
              x2={b.x + b.w + 26}
              y2="109"
              stroke="var(--accent)"
              strokeWidth="1.6"
              markerEnd="url(#spArr)"
            />
          )}
        </g>
      ))}

      <text x="410" y="186" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Why Neural ASR uses 80-dim Log-Mel instead of 13 MFCCs: CNN/Conformer encoders learn better spatial filters across correlated Mel bands!
      </text>
    </svg>
  );
}

function AsrArchitecturesSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of CTC conditional-independence frame alignment, RNN-T streaming lattice with prediction network, and Whisper encoder-decoder"
    >
      <rect x="14" y="14" width="792" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Three End-to-End ASR Paradigms: CTC vs. RNN-Transducer vs. Whisper Encoder–Decoder
      </text>

      {[
        {
          x: 28,
          title: '1. CTC (Non-Autoregressive)',
          body1: 'Encoder → frame probs P(π_t | X)',
          body2: 'Blank ε handles repeats & silence',
          pro: '+ Ultra-fast parallel decoding',
          con: '- Conditional independence P(y_t|y_<t) absent',
          tone: 'accent',
        },
        {
          x: 288,
          title: '2. RNN-T (Streaming Lattice)',
          body1: 'Acoustic Enc + Label Pred Net + Joint',
          body2: 'Emits k tokens or ε per audio frame t',
          pro: '+ True low-latency streaming + LM prior',
          con: '- Complex (T×U) Forward-Backward loss',
          tone: 'ok',
        },
        {
          x: 548,
          title: '3. Whisper (Enc–Dec AED)',
          body1: '30s Log-Mel Enc + Cross-Attn Dec',
          body2: 'Multitask tokens: <|en|><|transcribe|>',
          pro: '+ Zero-shot multilingual + timestamps',
          con: '- Offline 30s chunks; silent hallucination',
          tone: 'purple',
        },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="52" width="244" height="144" rx="8" fill={`var(--${c.tone}-soft)`} stroke={`var(--${c.tone})`} strokeWidth="1.5" />
          <text x={c.x + 122} y="74" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={`var(--${c.tone})`}>
            {c.title}
          </text>
          <rect x={c.x + 12} y="86" width="220" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x={c.x + 122} y="104" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.body1}
          </text>
          <text x={c.x + 122} y="120" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
            {c.body2}
          </text>
          <text x={c.x + 122} y="154" textAnchor="middle" fontSize="8.1" fontWeight="600" fill="var(--ok)">
            {c.pro}
          </text>
          <text x={c.x + 122} y="174" textAnchor="middle" fontSize="8.1" fontWeight="600" fill="var(--danger)">
            {c.con}
          </text>
        </g>
      ))}
    </svg>
  );
}

const CTC_COLLAPSE_CODE = `# CTC Alignment Collapse Rule B(pi) & Greedy Decoding
def ctc_collapse(path: list[str], blank: str = "ε") -> str:
    # Step 1: Merge consecutive identical tokens FIRST (keeps "e, ε, e" distinct!)
    dedup = []
    for sym in path:
        if not dedup or dedup[-1] != sym:
            dedup.append(sym)
    # Step 2: Strip all blank symbols ε
    return "".join(ch for ch in dedup if ch != blank)

assert ctc_collapse(["s", "e", "e", "e"]) == "se"     # Missing ε merges both e's!
assert ctc_collapse(["s", "e", "ε", "e"]) == "see"    # Blank separates repeated letter!
assert ctc_collapse(["ε", "c", "c", "a", "ε", "t"]) == "cat"`;

export const acousticFeaturesAsrCtcRnntWhisperTopic: Topic = {
  id: 'acoustic-features-asr-ctc-rnnt-whisper',
  number: '10.1',
  title: 'Speech Acoustic Features & End-to-End ASR (CTC, RNN-T, Whisper)',
  summary:
    'Bridge raw waveforms to linguistic phoneme cues via Mel-spectrograms and MFCCs, then master CTC blank alignments, streaming RNN-T, and Whisper multitask decoding.',
  status: 'ready',
  sections: [
    {
      id: 'mel-spectrograms-mfcc-intuition',
      number: '10.1.1',
      title: 'From Speech Waveforms to Mel-Spectrograms & MFCC Intuition',
      depth: 'concept',
      summary:
        'Convert 16 kHz audio into 100 Hz linguistic frames using human-ear Mel filterbanks and understand how MFCCs separate vocal-tract formants from pitch.',
      prerequisites: ['Chapter 1 (Phonetics / Phonology Basics)'],
      terms: [
        'Mel-spectrogram',
        'MFCC',
        'formant',
        'frame hop',
        'log-Mel filterbank',
      ],
      slides: [
        {
          id: 'speech-acoustic-vocab',
          title: 'Why Text NLP Needs an Acoustic Front-End for Spoken Language',
          subtitle: 'Compressing 16,000 audio samples per second into phoneme-bearing representations.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Raw audio changes too fast (16,000 numbers/sec) and hides vowel/consonant identity; 25ms Mel frames align speech cleanly with human auditory perception and phoneme durations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.55rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> A 3-second spoken sentence at 16 kHz
                contains <strong>48,000 waveform samples</strong>—longer than an entire novel chapter in tokens! Yet the
                actual linguistic message is just ~10 words (~35 phonemes). How do we compress raw sound into a compact,
                speaker-robust sequence for NLP?
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Frame &amp; Mel-Spectrogram Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>25ms Window / 10ms Hop:</strong> Speech vocal-tract shapes hold steady for ~20–30ms
                        (quasi-stationary), giving <strong>100 frames/sec</strong>.
                      </li>
                      <li>
                        <strong>Mel Scale:</strong> Nonlinear pitch warping{' '}
                        <MathFormula tex="m(f) = 2595 \log_{10}(1 + f/700)" /> mimicking human cochlea sensitivity
                        (fine resolution below 1 kHz for vowel formants, wider bins above).
                      </li>
                      <li>
                        <strong>Log-Mel Spectrogram:</strong> Matrix <MathFormula tex="\mathbb{R}^{80 \times T}" /> of
                        log-compressed energy across 80 Mel bands (standard input for Whisper &amp; Conformer ASR).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      MFCC Intuition (Formants vs. Pitch)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Source–Filter Model:</strong> Speech = vocal fold vibration (<em>pitch F0</em>) shaped
                        by throat/mouth resonances (<em>formants F1/F2</em> identifying vowels!).
                      </li>
                      <li>
                        <strong>MFCCs (Mel-Frequency Cepstral Coefficients):</strong> Apply a Discrete Cosine Transform
                        (DCT) across log-Mel bands to decorrelate features and isolate smooth vocal-tract shape in the
                        first ~13 coefficients.
                      </li>
                      <li>
                        <strong>Why Neural ASR Stopped at Log-Mel:</strong> Classical HMM/GMM models needed diagonal
                        covariance (MFCC), whereas CNN/Transformer layers exploit all 80 local Mel-band correlations!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of the Mel-spectrogram as the &quot;subword token embedding&quot; of spoken language: two speakers
              with different vocal pitches saying <em>&quot;bit&quot;</em> vs. <em>&quot;bat&quot;</em> produce
              distinct <strong>F1/F2 formant ridges</strong> in the lower Mel bands, while fricatives like{' '}
              <code>/s/</code> and <code>/sh/</code> light up upper Mel bands above 3 kHz. (See Signal Processing for
              the underlying STFT/FFT spectral math.)
            </p>
          ),
        },
        {
          id: 'speech-mel-mfcc-svg',
          title: 'Acoustic Front-End Pipeline: Waveform → Log-Mel → MFCC',
          subtitle: 'Tracing frame rate reduction (16,000 Hz → 100 Hz) and auditory frequency compression.',
          tag: 'Pipeline Diagram',
          visual: <SpeechToMelMfccSvg />,
          notes: (
            <p>
              Walk left-to-right: notice the huge dimensionality drop at each step. A 1-second clip starts at 16,000
              time-domain floats, condenses into 100 overlapping 25ms frames (each an 80-dim log-Mel vector), and
              subsampling inside Conformer/Whisper conv stems drops that further to 50 or 25 frames/sec—right in the
              sweet spot for Transformer self-attention!
            </p>
          ),
        },
        {
          id: 'mel-worked-framing-example',
          title: 'Worked Example: Frame Count, Mel Compression & Subsampling Budget',
          subtitle: 'Computing exact tensor shapes for Whisper’s 30-second Mel front-end by hand.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Whisper Audio Input Spec (16 kHz · 10ms Hop · 80 Mel Bins)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Suppose a user speaks a <strong>30-second</strong> clip (or 4 seconds padded to 30 seconds in standard
                  Whisper). How many acoustic frames enter the Transformer encoder?
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: Log-Mel Spectrogram Shape</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • Hop size = 10ms = 160 samples at 16 kHz.
                      <br />• Frames in 30s: <MathFormula tex="T_{\text{mel}} = 30 / 0.010 = \mathbf{3{,}000}" /> frames.
                      <br />• Tensor size: <MathFormula tex="80 \times 3{,}000" /> floats (only 240k values vs 480k raw!).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: Conv Stem Stride-2 Subsampling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • Two Conv1D layers (second with stride 2) halve sequence length:
                      <br />• Encoder sequence length: <MathFormula tex="T_{\text{enc}} = 3000 / 2 = \mathbf{1{,}500}" />{' '}
                      tokens (20ms/token, 50 Hz!).
                      <br />• Attention cost drops by <MathFormula tex="2^2 = \mathbf{4\times}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Look at why Whisper pads every input to 30 seconds (1,500 encoder positions): fixed positional embeddings up
              to 1,500 allow batching variable-length audio cleanly, though short 1-second utterances pay for 30s of
              encoder attention unless chunked or replaced by streaming Conformer/CTC encoders!
            </p>
          ),
        },
        {
          id: 'mel-check-question',
          title: 'Retrieval Check: Log-Mel Filterbanks vs. MFCCs',
          subtitle: 'Verify why modern neural ASR uses log-Mel spectrograms while classical GMM-HMMs needed MFCCs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer trains a Conformer-CTC ASR model and tests swapping 80-dim log-Mel filterbanks for 13-dim MFCCs (after DCT compression)."
              prompt="Why do modern deep ASR encoders typically outperform 13-dim MFCCs when fed 80-dim log-Mel spectrograms?"
              options={[
                {
                  id: 'a',
                  label: '80-dim log-Mel preserves full spectral-band correlations and upper-frequency cues that CNN/Conformer layers learn better directly, whereas DCT truncating to 13 MFCCs discards fine spectral detail needed only for diagonal-covariance GMMs',
                  detail: 'Neural layers handle correlated local frequency bands and exploit richer acoustic cues',
                },
                {
                  id: 'b',
                  label: 'MFCCs eliminate time frames completely, collapsing an utterance into a single static vector',
                  detail: 'MFCCs lose temporal ordering',
                },
                {
                  id: 'c',
                  label: 'Log-Mel filterbanks operate directly on raw bytes without Fourier transforms or windowing',
                  detail: 'No windowing required',
                },
                {
                  id: 'd',
                  label: '13-dim MFCCs cannot represent vowels because DCT zeroes out frequencies below 4 kHz',
                  detail: 'DCT strips low frequencies',
                },
              ]}
              correctId="a"
              explanation="MFCCs apply a DCT across log-Mel bands specifically to decorrelate features for classical Gaussian Mixture Models with diagonal covariance matrices. Deep Conformer/Transformer encoders thrive on correlated 80-bin log-Mel spectrograms without losing high-order spectral detail."
            />
          ),
          notes: (
            <p>
              Keep that historical reason in mind: DCT decorrelation was a mathematical necessity for GMMs, not an
              intrinsic improvement for neural networks!
            </p>
          ),
        },
      ],
    },
    {
      id: 'ctc-rnnt-whisper-asr',
      number: '10.1.2',
      title: 'End-to-End ASR: CTC Blank Alignment, RNN-T Streaming & Whisper',
      depth: 'mechanism',
      summary:
        'Align variable-length acoustic frames to shorter text transcripts via CTC blank marginalization, stream token-by-token with RNN-T, and decode multitask Whisper tokens.',
      prerequisites: ['Section 10.1.1 (Mel-Spectrograms)'],
      terms: [
        'CTC',
        'blank token',
        'RNN-Transducer',
        'prediction network',
        'Whisper',
        'silence hallucination',
      ],
      slides: [
        {
          id: 'asr-vocab-primer',
          title: 'The Acoustic-to-Text Alignment Problem: 150 Frames → 12 Letters',
          subtitle: 'How ASR learns alignments automatically without hand-labeled phoneme timestamps.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Audio frames vastly outnumber text tokens and speakers stretch words unpredictably; CTC, RNN-T, and Cross-Attention AED solve this alignment problem with three distinct speed/accuracy trade-offs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.55rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> When two people say{' '}
                <em>&quot;hello&quot;</em>, one takes 300ms (30 frames) and the other drawls <em>&quot;heeeellooo&quot;</em>{' '}
                for 900ms (90 frames). Training datasets give only the audio + transcript <code>&quot;hello&quot;</code>
                —never frame-level alignment labels!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">CTC &amp; RNN-T Streaming Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>CTC Blank Token (<MathFormula tex="\epsilon" />):</strong> Special symbol emitted for
                        silence, transition frames, or separating consecutive duplicate characters (<code>see → s e ε e</code>).
                      </li>
                      <li>
                        <strong>CTC Independence Assumption:</strong> Predicts{' '}
                        <MathFormula tex="P(\pi_t \mid X)" /> independently per frame—fast, but weak spelling/LM
                        coherence without external beam-search LM fusion.
                      </li>
                      <li>
                        <strong>RNN-Transducer (RNN-T):</strong> Combines an Acoustic Encoder + an autoregressive{' '}
                        <strong>Prediction Network</strong> (LM over emitted tokens) via a Joint MLP over{' '}
                        <MathFormula tex="(t, u)" />!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Whisper (Attention Enc–Dec)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Multitask Prompt Tokens:</strong> Decoder starts with special tokens like{' '}
                        <code>&lt;|startoftranscript|&gt;&lt;|en|&gt;&lt;|transcribe|&gt;&lt;|0.00|&gt;</code>.
                      </li>
                      <li>
                        <strong>Weakly Supervised Scale:</strong> 680k+ hours (v1–v3) yields extraordinary accent and
                        noise robustness across 99 languages.
                      </li>
                      <li>
                        <strong>Silence Hallucination Pitfall:</strong> Without Voice Activity Detection (VAD), Decoder
                        cross-attention over background noise loops YouTube phrases (<em>&quot;Thanks for watching!&quot;</em>).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how RNN-T dominates on-device live dictation (iOS/Android/Zoom captions): unlike Whisper, which
              cross-attends over a whole 30-second window, RNN-T advances frame-by-frame causally (<MathFormula tex="t" />)
              while still conditioning on every previously emitted word (<MathFormula tex="u" />) via its Prediction
              Network!
            </p>
          ),
        },
        {
          id: 'asr-architectures-diagram',
          title: 'Comparing CTC, RNN-Transducer, and Whisper Architectures',
          subtitle: 'Speed vs. streaming latency vs. zero-shot robustness across the three dominant ASR designs.',
          tag: 'Architecture Diagram',
          visual: <AsrArchitecturesSvg />,
          notes: (
            <p>
              Compare the three columns: (1) <strong>CTC</strong> is pure encoder-only—1 forward pass gives all frame
              logits simultaneously, making it lightning fast for offline batch transcription or as an auxiliary encoder
              loss alongside AED. (2) <strong>RNN-T</strong> fixes CTC&apos;s missing language model by feeding
              previously emitted tokens into a tiny causal LSTM/Transformer Prediction Network. (3) <strong>Whisper</strong>{' '}
              gives the strongest multilingual zero-shot accuracy via full cross-attention, at the cost of non-streaming
              chunk latency (unless wrapped in SimulStreaming / Whisper-Streaming heuristics).
            </p>
          ),
        },
        {
          id: 'ctc-worked-path-example',
          title: 'Worked Example: CTC Collapse Rule B(π) & Exact Path Marginalization',
          subtitle: 'Calculating P("see" | X) across 4 frames and proving why repeated letters require ε.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  4-Frame CTC Emission Table for Target Word &quot;see&quot;
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Suppose per-frame probabilities are:
                  <br />• <span className="mono">t=1: P(s)=0.80</span> | <span className="mono">t=2: P(e)=0.80, P(ε)=0.15</span> |{' '}
                  <span className="mono">t=3: P(ε)=0.70, P(e)=0.25</span> | <span className="mono">t=4: P(e)=0.85</span>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: Collapse Order Matters!</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Rule <MathFormula tex="\mathcal{B}(\pi)" />: <strong>(1)</strong> collapse adjacent repeats,{' '}
                      <strong>(2)</strong> remove <MathFormula tex="\epsilon" />:
                      <br />• <span className="mono">[s, e, e, e] → [s, e] → &quot;se&quot;</span> (Wrong!)
                      <br />• <span className="mono">[s, e, ε, e] → [s, e, ε, e] → &quot;see&quot;</span> (Right!)
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: Sum Valid Alignments</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Valid 4-frame paths in <MathFormula tex="\mathcal{B}^{-1}(\text{see})" />:
                      <br />• <span className="mono">P(s, e, ε, e)</span> = <MathFormula tex="0.80 \cdot 0.80 \cdot 0.70 \cdot 0.85 = 0.3808" />
                      <br />• <span className="mono">P(s, ε, e, e)</span> = <MathFormula tex="0.80 \cdot 0.15 \cdot 0.25 \cdot 0.85 = 0.0255" />
                      <br />• Total <MathFormula tex="P(\text{see} \mid X) = \mathbf{40.6\%}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              For real 500-frame utterances, enumerating all paths <MathFormula tex="\mathcal{B}^{-1}(Y)" /> explicitly
              would be exponential—so CTC uses dynamic programming (the <strong>Forward-Backward algorithm</strong> over
              an expanded label sequence interleaved with blanks <MathFormula tex="\epsilon, y_1, \epsilon, y_2, \dots, \epsilon" />
              ) in <MathFormula tex="O(T \cdot |Y|)" /> time!
            </p>
          ),
        },
        {
          id: 'asr-code-derivation-check',
          title: 'CTC Objectives, Collapse Code & Whisper Production Check',
          subtitle: 'Inspect the CTC marginalization equations, collapse logic, and test your understanding of RNN-T vs. CTC.',
          tag: 'Theory, Code & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="CTC Marginal Likelihood & RNN-T Joint Lattice"
                steps={[
                  {
                    label: 'CTC Loss (Negative Log Marginal Likelihood)',
                    tex: '\\mathcal{L}_{\\text{CTC}} = -\\log \\sum_{\\pi \\in \\mathcal{B}^{-1}(Y)} \\prod_{t=1}^T P(\\pi_t \\mid X)',
                    note: 'Independence assumption factors P(pi | X) as a frame product; Forward-Backward DP sums all valid alignments exactly.',
                  },
                  {
                    label: 'RNN-T Joint Emission Over Acoustic Frame t & Label Step u',
                    tex: 'P(k \\mid t, u) = \\text{softmax}\\big(\\text{Joint}(\\mathbf{f}_t^{\\text{enc}},\\; \\mathbf{g}_u^{\\text{pred}})\\big), \\quad k \\in \\mathcal{V} \\cup \\{\\epsilon\\}',
                    note: 'If k != blank, advance u -> u+1 (emit token within same frame t); if k == blank, advance t -> t+1.',
                  },
                ]}
              />

              <CodeWalkthrough
                title="CTC Collapse Rule B(π)"
                filename="ctc_decode.py"
                language="python"
                code={CTC_COLLAPSE_CODE}
                steps={[
                  {
                    title: 'Deduplicate Adjacent Identical Tokens First',
                    lines: [4, 5, 6, 7],
                    tag: 'Merge Repeats',
                    explanation:
                      'Consecutive frames of the same character ("c, c") represent one held phoneme and collapse into a single "c".',
                  },
                  {
                    title: 'Strip Blanks ε Second',
                    lines: [9],
                    tag: 'Preserve True Doubles',
                    explanation:
                      'Because blanks are stripped AFTER deduplication, an intervening ε ("e, ε, e") keeps the two "e"s separate in "see".',
                  },
                ]}
              />

              <CheckQuestion
                scenario="You deploy Whisper-large-v3 on raw customer phone call recordings that contain 12 seconds of hold music / silence before an agent speaks. Without preprocessing, transcripts frequently contain 'Thank you for watching! Please subscribe.' during the silent segment."
                prompt="Why does Whisper hallucinate plausible YouTube captions during silence, and what is the standard production fix?"
                options={[
                  {
                    id: 'a',
                    label: 'Whisper uses CTC blank tokens which randomly sample subtitles when probabilities sum below 1.0',
                    detail: 'CTC blank collapse triggers subtitles',
                  },
                  {
                    id: 'b',
                    label: 'Whisper’s autoregressive decoder generates high-prior pretraining phrases when cross-attending to uninformative noise/silence; gating segments with Silero-VAD + no_speech_prob thresholds eliminates silent loops',
                    detail: 'Pre-segment audio with Voice Activity Detection (VAD) and enforce compression-ratio / no-speech filters',
                  },
                  {
                    id: 'c',
                    label: 'Converting 16 kHz audio to 80-dim log-Mel spectrograms injects artificial YouTube watermarks',
                    detail: 'Mel filterbanks cause hallucination',
                  },
                  {
                    id: 'd',
                    label: 'Switching to greedy decoding (beam=1) removes all silence hallucinations automatically',
                    detail: 'Greedy decoding never hallucinates',
                  },
                ]}
                correctId="b"
                explanation="Whisper's autoregressive Transformer decoder always tries to predict tokens conditioned on prompt + cross-attention; on silent/noisy 30s chunks it falls back to high-frequency captioning priors from its weakly supervised web training set. Running Silero-VAD before Whisper prevents feeding pure silence to the decoder."
              />
            </div>
          ),
          notes: (
            <p>
              Always remember: in production ASR pipelines, <strong>VAD gating + Whisper hallucination filters</strong>{' '}
              (<code>no_speech_prob</code>, <code>compression_ratio &gt; 2.4</code> for repetition loops, and{' '}
              <code>avg_logprob</code>) are mandatory guards!
            </p>
          ),
        },
      ],
    },
  ],
};
