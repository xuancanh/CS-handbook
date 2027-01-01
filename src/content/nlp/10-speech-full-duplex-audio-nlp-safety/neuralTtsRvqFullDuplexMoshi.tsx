import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MathFormula, SequenceDiagram, StateTrace } from '@/primitives';
import { CtcWhisperDuplexTurnLab } from './labs/CtcWhisperDuplexTurnLab';

function RvqCodecSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Residual Vector Quantization RVQ audio codec stacking coarse semantic codebook q=1 and fine acoustic residual codebooks q=2..Q"
    >
      <defs>
        <marker id="rvqArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="792" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Residual Vector Quantization (RVQ): Turning Continuous Speech Into Q Discrete Token Streams
      </text>

      <rect x="28" y="64" width="136" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="96" y="88" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Encoder Vector z_t
      </text>
      <text x="96" y="106" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        12.5 Hz latent (Mimi)
      </text>

      <line x1="164" y1="93" x2="198" y2="93" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#rvqArr)" />

      {/* Stage 1 */}
      <rect x="200" y="54" width="166" height="78" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="283" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Codebook q=1 (Semantic)
      </text>
      <text x="283" y="92" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        c₁ = argmin ||z_t - e_k||
      </text>
      <text x="283" y="110" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        r₁ = z_t - e_(c₁)
      </text>

      <line x1="366" y1="93" x2="400" y2="93" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#rvqArr)" />

      {/* Stage 2 */}
      <rect x="402" y="54" width="166" height="78" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="485" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Codebook q=2 (Prosody)
      </text>
      <text x="485" y="92" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        c₂ = argmin ||r₁ - e_k||
      </text>
      <text x="485" y="110" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        r₂ = r₁ - e_(c₂)
      </text>

      <line x1="568" y1="93" x2="602" y2="93" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#rvqArr)" />

      {/* Stage Q */}
      <rect x="604" y="54" width="186" height="78" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="697" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        Codebooks q=3..8 (Timbre)
      </text>
      <text x="697" y="92" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        ẑ_t = Σ_(q=1..8) e_(c_q)
      </text>
      <text x="697" y="110" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Decoder → 24 kHz audio
      </text>

      <rect x="28" y="148" width="762" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="409" y="166" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Why Split RVQ Instead of One Huge Codebook?
      </text>
      <text x="409" y="182" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        A single 100-bit codebook needs 2¹⁰⁰ entries (impossible!). 8 stacked 11-bit RVQ codebooks need only 8 × 2,048 entries!
      </text>
    </svg>
  );
}

export const neuralTtsRvqFullDuplexMoshiTopic: Topic = {
  id: 'neural-tts-rvq-full-duplex-moshi',
  number: '10.2',
  title: 'Neural TTS, Discrete RVQ Codecs & Full-Duplex Turn-Taking (Moshi)',
  summary:
    'Compress speech waveforms into discrete Residual Vector Quantization tokens and replace slow half-duplex ASR→LLM→TTS cascades with dual-stream full-duplex audio language models.',
  status: 'ready',
  sections: [
    {
      id: 'neural-tts-and-rvq-codecs',
      number: '10.2.1',
      title: 'Neural Text-to-Speech & Residual Vector Quantization (RVQ) Codecs',
      depth: 'mechanism',
      summary:
        'Connect G2P/prosody modeling to modern neural audio codecs (EnCodec, Mimi) that turn continuous audio into stacked discrete token streams.',
      prerequisites: ['Section 10.1 (Speech Representations)'],
      terms: [
        'neural TTS',
        'grapheme-to-phoneme',
        'Residual Vector Quantization',
        'EnCodec / Mimi',
        'semantic token',
      ],
      slides: [
        {
          id: 'tts-rvq-vocab',
          title: 'How Language Models Speak: From Text Graphemes to Discrete Audio Tokens',
          subtitle: 'Bridging discrete text tokens and continuous 24 kHz waveforms via RVQ codebooks.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Autoregressive Transformers require discrete tokens; Residual Vector Quantization (RVQ) factorizes continuous speech frames into Q stacked residual codebooks so an Audio LM can generate natural speech.',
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
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> A text LLM predicts discrete token
                IDs from a 50k vocabulary—so how can a speech model predict natural-sounding voice with tone, emotion,
                laughter, and breathing at 24,000 samples/sec? If we quantize audio into <em>one</em> giant codebook, it
                would need trillions of entries!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Neural TTS Pipeline
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Text Normalization &amp; G2P:</strong> Expands <code>&quot;$42&quot; → &quot;forty-two
                        dollars&quot;</code> and resolves heteronyms (<code>read</code> /riːd/ vs /rɛd/) via
                        grapheme-to-phoneme conversion.
                      </li>
                      <li>
                        <strong>Prosody &amp; Acoustic Prediction:</strong> Generates phoneme duration, pitch, and
                        energy (FastSpeech/VITS) or discrete codec tokens (VALL-E / XTTS).
                      </li>
                      <li>
                        <strong>Neural Vocoder:</strong> Converts spectrograms or codec latents into crisp 24 kHz
                        time-domain audio (HiFi-GAN / Vocos / Mimi decoder).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      RVQ Audio Codecs (SoundStream / EnCodec / Mimi)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Quantize → Subtract Residual → Repeat:</strong> Layer 1 picks nearest centroid{' '}
                        <MathFormula tex="e_{c_1}" />; Layer 2 quantizes the leftover error{' '}
                        <MathFormula tex="r_1 = z - e_{c_1}" />!
                      </li>
                      <li>
                        <strong>Split Semantic vs. Acoustic (Mimi):</strong> Distilling WavLM into codebook{' '}
                        <MathFormula tex="q=1" /> puts phonetic/linguistic meaning in stream 1 while{' '}
                        <MathFormula tex="q=2\dots8" /> encode timbre &amp; room acoustics!
                      </li>
                      <li>
                        <strong>Ultra-Low Bitrate:</strong> Mimi runs at just <strong>12.5 Hz</strong> × 8 codebooks ×
                        11 bits = <strong>1.1 kbps</strong>!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the linguistic connection in <strong>G2P (Grapheme-to-Phoneme)</strong>: English spelling is so
              irregular that zero-shot TTS still trips on homographs like <em>&quot;lead the project&quot;</em> vs.{' '}
              <em>&quot;lead pipe&quot;</em> or <em>&quot;lives&quot;</em> unless contextualized by an LM! Meanwhile,
              distilling semantic representations into the first RVQ codebook (<MathFormula tex="q=1" />) lets Audio LMs
              focus most compute on coarse phonetic meaning before filling in fine acoustic texture.
            </p>
          ),
        },
        {
          id: 'rvq-codec-diagram',
          title: 'Inside Residual Vector Quantization (RVQ)',
          subtitle: 'Hierarchical error refinement turns exponential codebook growth into compact stacked tokens.',
          tag: 'Architecture Diagram',
          visual: <RvqCodecSvg />,
          notes: (
            <p>
              Walk through the cascade: at frame <MathFormula tex="t" />, the encoder outputs a continuous vector{' '}
              <MathFormula tex="z_t" />. Codebook 1 finds the closest codeword <MathFormula tex="e_{c_1}" />, subtracts
              it to form residual <MathFormula tex="r_1" />, and passes <MathFormula tex="r_1" /> to Codebook 2. During
              decoding, we simply look up the <MathFormula tex="Q" /> codewords and sum them:{' '}
              <MathFormula tex="\hat{z}_t = \sum_{q=1}^Q e_{c_q}" />!
            </p>
          ),
        },
        {
          id: 'rvq-worked-quantization',
          title: 'Worked Example: 2-Stage RVQ Quantization & Bitrate Math',
          subtitle: 'Quantizing a 2D latent vector step-by-step and computing codec bitrate.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  2-Stage RVQ Example (Latent Vector z = [2.6, 1.3])
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  • <strong>Codebook 1 (Coarse):</strong> <span className="mono">e₀=[0,0], e₁=[2,1], e₂=[4,2]</span>
                  <br />• <strong>Codebook 2 (Fine Residual):</strong>{' '}
                  <span className="mono">f₀=[0,0], f₁=[0.5, 0.25], f₂=[-0.5, -0.25]</span>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: Quantize &amp; Compute Residual</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • Closest in Codebook 1: <span className="mono">c₁ = 1 (e₁ = [2, 1])</span>.
                      <br />• Residual: <MathFormula tex="r_1 = [2.6, 1.3] - [2, 1] = [0.6, 0.3]" />.
                      <br />• Closest in Codebook 2: <span className="mono">c₂ = 1 (f₁ = [0.5, 0.25])</span>!
                      <br />• Reconstruction: <MathFormula tex="\hat{z} = [2.5, 1.25]" /> (tiny error <MathFormula tex="[0.1, 0.05]" />)!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: Mimi Codec Bitrate Formula</div>
                    <MathFormula
                      display
                      tex="\text{Bitrate} = f_{\text{frame}} \times Q \times \log_2(K)"
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For Mimi (<MathFormula tex="f=12.5\text{ Hz}" />, <MathFormula tex="Q=8" />,{' '}
                      <MathFormula tex="K=2048 \Rightarrow 11\text{ bits}" />):
                      <br />
                      <MathFormula tex="12.5 \times 8 \times 11 = \mathbf{1{,}100\text{ bps} = 1.1\text{ kbps}}" /> (vs. 384 kbps raw 16-bit 24 kHz PCM!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Look at that compression ratio: <strong>349× smaller</strong> than raw 24 kHz PCM, yet completely causal and
              decodable in 80ms frames! That ultra-low 12.5 Hz frame rate is what makes streaming an Audio LM in real
              time feasible on a single GPU.
            </p>
          ),
        },
        {
          id: 'rvq-check-question',
          title: 'Retrieval Check: Why Semantic Distillation & Multi-Stage RVQ Matter',
          subtitle: 'Verify the exact mechanism behind RVQ codebook scaling and stream separation.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An audio engineer compares a single flat Vector Quantizer (VQ) codebook of 2^22 entries against a 2-stage RVQ with two codebooks of 2^11 = 2,048 entries each, both delivering 22 bits per frame."
              prompt="Why is the 2-stage RVQ tractable while the single 22-bit flat VQ fails in practice?"
              options={[
                {
                  id: 'a',
                  label: 'Flat VQ requires storing and searching 4.19 million centroids per frame with severe codebook collapse, whereas 2-stage RVQ only maintains 4,096 centroids total by quantizing residual error sequentially',
                  detail: 'Additive residual composition scales linearly in Q·K instead of exponentially in K^Q',
                },
                {
                  id: 'b',
                  label: 'Flat VQ cannot run on 16 kHz or 24 kHz waveforms unless converted to MFCCs first',
                  detail: 'VQ requires MFCC inputs',
                },
                {
                  id: 'c',
                  label: 'RVQ doubles the audio frame rate automatically so no vocoder is needed',
                  detail: 'RVQ replaces the decoder',
                },
                {
                  id: 'd',
                  label: '2-stage RVQ guarantees zero reconstruction error on arbitrary signals',
                  detail: 'RVQ is lossless compression',
                },
              ]}
              correctId="a"
              explanation="Two stacked 11-bit RVQ codebooks express 2048 × 2048 = 4.19M effective combinations while storing and searching only 2,048 + 2,048 = 4,096 centroids! Flat 22-bit VQ suffers extreme memory, compute, and dead-codebook collapse."
            />
          ),
          notes: (
            <p>
              With RVQ converting continuous speech into neat discrete token streams, we are ready for the breakthrough
              architectural leap: <strong>full-duplex audio language modeling</strong>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'full-duplex-turn-taking-moshi',
      number: '10.2.2',
      title: 'Full-Duplex Turn-Taking (Moshi) vs. Half-Duplex Pipelines',
      depth: 'sota',
      summary:
        'Eliminate 1.5s turn-taking lag, backchannel collisions, and barge-in deafness using dual-stream full-duplex modeling and Inner Monologue.',
      prerequisites: ['Section 10.1 (ASR) & 10.2.1 (RVQ Codecs)'],
      terms: [
        'full-duplex',
        'half-duplex cascade',
        'barge-in',
        'backchannel',
        'Moshi',
        'Inner Monologue',
        'RQ-Transformer',
      ],
      slides: [
        {
          id: 'duplex-vocab-primer',
          title: 'Why Voice Agents Feel Robotic: The Half-Duplex Turn-Taking Bottleneck',
          subtitle: 'Human conversation overlaps constantly; walkie-talkie pipelines force awkward 1.5-second silences.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Half-duplex cascades serialize VAD → ASR → LLM → TTS and drop acoustic cues; Full-Duplex models (Moshi) process User and System audio streams simultaneously every 80ms frame.',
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
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> In natural human conversation,
                turn gaps average <strong>~200ms</strong>, listeners interject <em>&quot;mm-hmm&quot;</em>{' '}
                (backchannels) without stopping the speaker, and interruptions resolve instantaneously. Classic{' '}
                <code>VAD → ASR → LLM → TTS</code> cascades lock the mic-speaker turn like a walkie-talkie, creating
                1–3s awkward pauses and cutting off user cues!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Conversational Turn-Taking Terms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>VAD Endpointing Delay:</strong> Waiting 500–800ms of silence just to guess whether the
                        user finished speaking—before ASR even finishes!
                      </li>
                      <li>
                        <strong>Backchannel:</strong> Short cooperative acknowledgment (<em>&quot;yeah&quot;, &quot;uh-huh&quot;</em>)
                        that does <em>not</em> claim the floor.
                      </li>
                      <li>
                        <strong>Barge-In:</strong> User intentionally interrupting the AI mid-sentence to redirect or
                        correct it.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Moshi Architecture (Kyutai, 2024)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Dual Parallel Audio Streams:</strong> Generates System RVQ tokens while simultaneously
                        conditioning on User RVQ tokens at <em>every</em> 80ms frame (zero turn lock!).
                      </li>
                      <li>
                        <strong>Inner Monologue:</strong> Aligns and predicts the System&apos;s own <em>text tokens</em>{' '}
                        slightly ahead of its audio tokens—keeping factual reasoning sharp without an external ASR+TTS!
                      </li>
                      <li>
                        <strong>RQ-Transformer:</strong> Temporal Transformer across time <MathFormula tex="t" /> +
                        Depth Transformer across <MathFormula tex="Q" /> RVQ codebooks at each step.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how clever <strong>Inner Monologue</strong> is: early pure-audio LMs (like GSLM) babbled
              grammatically fluent nonsense because raw audio tokens lack dense lexical semantics. By training Moshi to
              jointly emit <code>[text_token_t, semantic_q1_t, acoustic_q2..8_t]</code> in lockstep with a slight text
              lead, Moshi inherits LLM reasoning and linguistic coherence while staying natively full-duplex at ~160–200ms
              latency!
            </p>
          ),
        },
        {
          id: 'duplex-sequence-diagram',
          title: 'Latency Breakdown: Half-Duplex Cascade vs. Moshi Dual-Stream',
          subtitle: 'Step through the exact message hops that cost cascades 1,400+ ms vs. Moshi’s 160–200 ms.',
          tag: 'Sequence Comparison',
          visual: (
            <SequenceDiagram
              title="Turn-Taking Path: Cascade Pipeline vs. Moshi Dual-Stream"
              actors={[
                { id: 'user', label: 'User Audio', sublabel: 'Continuous Mic' },
                { id: 'pipe', label: 'VAD / ASR / Text LLM', sublabel: 'Cascade Stage' },
                { id: 'tts', label: 'TTS / Vocoder', sublabel: 'Audio Out' },
                { id: 'moshi', label: 'Moshi RQ-LM', sublabel: 'Dual RVQ + Text' },
              ]}
              steps={[
                {
                  from: 'user',
                  to: 'pipe',
                  label: 'Cascade 1: Wait for VAD end-of-turn silence',
                  detail: 'Half-duplex VAD must wait ~600ms of silence to avoid cutting off user pauses.',
                  cost: '+600 ms',
                  kind: 'fault',
                },
                {
                  from: 'pipe',
                  to: 'tts',
                  label: 'Cascade 2: ASR finalize → LLM TTFT → TTS first chunk',
                  detail: 'ASR transcript flushes, LLM prefills/starts decoding, and TTS synthesizes first phoneme window.',
                  cost: '+850 ms (1.45s total)',
                  kind: 'fault',
                },
                {
                  from: 'user',
                  to: 'moshi',
                  label: 'Moshi 1: Continuous Mimi RVQ frame (80ms) ingested',
                  detail: 'No VAD endpoint wait! Both user and system RVQ streams stay open at every 80ms tick.',
                  cost: '80 ms',
                  kind: 'normal',
                },
                {
                  from: 'moshi',
                  to: 'user',
                  label: 'Moshi 2: Inner Monologue + Sys RVQ emitted in lockstep',
                  detail: 'Temporal + Depth RQ-Transformer emits next system audio frame immediately (~160–200ms total latency).',
                  cost: '~160–200 ms',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Also notice what cascades lose completely: <strong>prosody and emotion</strong>! When ASR flattens a
              user&apos;s hesitant sigh or rushed interruption into plain lowercase text, the downstream text LLM has
              zero idea whether the user was sarcastic, urgent, or just giving a polite <code>&quot;mm-hmm&quot;</code>.
              Native audio-to-audio models preserve prosody end-to-end.
            </p>
          ),
        },
        {
          id: 'duplex-state-trace',
          title: 'Frame-by-Frame Trace: Handling Simultaneous Barge-In & Backchannels',
          subtitle: 'Watch Moshi’s dual-stream state distinguish a listener cue from a true interruption.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Moshi Dual-Stream State Across Overlapping Speech"
              columns={['Stream / Buffer', 'Current State', 'Transition']}
              steps={[
                {
                  label: 'Frame 10 (0.80s): System Speaking',
                  summary: 'AI explains deployment step while user mic is silent.',
                  status: 'normal',
                  state: {
                    user_rvq_in: 'silence',
                    inner_monologue: '"First check the DNS"',
                    sys_rvq_out: 'speaking (active)',
                    turn_decision: 'hold_floor',
                  },
                },
                {
                  label: 'Frame 11 (0.88s): User Backchannel',
                  summary: 'User says "mm-hmm" briefly; AI recognizes cooperative backchannel and keeps speaking!',
                  status: 'ok',
                  state: {
                    user_rvq_in: '"mm-hmm" (short)',
                    inner_monologue: '"records in console"',
                    sys_rvq_out: 'speaking (unbroken)',
                    turn_decision: 'continue_over_backchannel',
                  },
                },
                {
                  label: 'Frame 22 (1.76s): Barge-In Onset',
                  summary: 'User cuts in forcefully: "Wait, staging!" — Moshi yields floor within 2 frames (160ms).',
                  status: 'ok',
                  state: {
                    user_rvq_in: '"Wait, staging!"',
                    inner_monologue: '[STOP_SYS] "Got it"',
                    sys_rvq_out: 'yield → "Got it..."',
                    turn_decision: 'yield_and_pivot',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Compare that clean transition at Frame 11 and Frame 22 against traditional half-duplex cascades: cascades
              either abort on every <code>&quot;mm-hmm&quot;</code> (making conversation feel jittery) or lock out user
              interruptions until buffered TTS audio finishes draining!
            </p>
          ),
        },
        {
          id: 'duplex-lab-and-check',
          title: 'Interactive Lab & Turn-Taking Retrieval Check',
          subtitle: 'Experiment with CTC blank alignments and Moshi vs. Cascade full-duplex timelines.',
          tag: 'Interactive Lab & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CtcWhisperDuplexTurnLab />
              <CheckQuestion
                scenario="A voice customer-support bot uses VAD → Whisper → Text LLM → Streaming TTS. Users complain that whenever they say 'uh-huh' to show they are listening, the bot abruptly stops talking, waits 1.2 seconds, and replies 'You're welcome, anything else?'"
                prompt="Which architectural limitation causes this failure, and how does Moshi’s design resolve it?"
                options={[
                  {
                    id: 'a',
                    label: 'Whisper cannot tokenize filler sounds like "uh-huh" unless switched from log-Mel to 13-dim MFCCs',
                    detail: 'Acoustic front-end issue',
                  },
                  {
                    id: 'b',
                    label: 'Increasing RVQ codebooks from 8 to 32 forces the TTS vocoder to ignore all microphone input',
                    detail: 'RVQ codebook depth fixes turn-taking',
                  },
                  {
                    id: 'c',
                    label: 'The half-duplex VAD treats any user audio energy as a turn-claiming interruption and flushes the pipeline; Moshi’s dual-stream full-duplex architecture models user + system RVQ streams simultaneously and distinguishes cooperative backchannels from floor-claiming barge-ins',
                    detail: 'Continuous dual-stream modeling preserves overlapping speech semantics without rigid VAD floor locks',
                  },
                  {
                    id: 'd',
                    label: 'CTC collapse merges "uh-huh" into blank ε, causing the LLM to receive an empty prompt',
                    detail: 'CTC blank collapse triggers reply',
                  },
                ]}
                correctId="c"
                explanation="In a half-duplex cascade, VAD only tracks acoustic energy (binary speech vs. silence) and cancels TTS output whenever user audio crosses threshold. Moshi keeps both User and System audio streams active every 80ms, learning naturally when to speak through 'uh-huh' vs. when to yield on real barge-ins."
              />
            </div>
          ),
          notes: (
            <p>
              Notice how the lab lets you test both halves of Chapter 10&apos;s audio machinery: try toggling{' '}
              <code>Simulate Missing ε</code> on <code>&quot;see&quot;</code> in CTC mode, then switch to{' '}
              <strong>Moshi Full-Duplex</strong> mode to inspect Backchannel vs. Barge-In side-by-side.
            </p>
          ),
        },
      ],
    },
  ],
};
