import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { WatermarkC2paCalibrationLab } from './labs/WatermarkC2paCalibrationLab';

export const watermarkAttacksCalibrationTopic: Topic = {
  id: 'watermark-attacks-and-calibration',
  number: '9.2',
  title: 'Watermark Scrubbing, Spoofing, Copyright Opt-Outs & Calibration',
  summary:
    'Analyze watermark scrubbing and spoofing attacks, derive Bayes-optimal false-positive calibration under base-rate imbalance, and run Staff provenance triage in the interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'watermark-scrubbing-spoofing-and-base-rate',
      number: '9.2.1',
      title: 'Watermark Scrubbing, Spoofing Attacks & Base-Rate Calibration',
      depth: 'internals',
      summary:
        'Why paraphrasing and diffusion regeneration erase watermarks, how attackers spoof fake watermarks onto human text, and why 1% FPR destroys precision at low prevalence.',
      terms: [
        'Watermark Scrubbing',
        'Watermark Spoofing',
        'Piggybacking Attack',
        'Base-Rate Fallacy',
        'Positive Predictive Value (PPV)',
      ],
      slides: [
        {
          id: 'watermark-trilemma-and-attacks',
          title: 'The Watermark Attack Surface: Scrubbing, Spoofing & Opt-Out Evasion',
          subtitle: 'Why no statistical watermark is unconditionally unbreakable',
          tag: 'Adversarial Internals',
          fragments: 2,
          takeaway:
            'Every statistical watermark balances fluency (quality), survival under edits (robustness), and resistance to spoofing (security).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Two Opposite Threats:</strong> Most teams worry only about{' '}
                  <strong>scrubbing</strong> (erasing a watermark to pass off AI content as human).
                  Equally dangerous is <strong>spoofing</strong>: forging a company&apos;s watermark
                  onto abusive or defamatory <em>human</em> content to frame the AI provider!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Scrubbing Attacks (False Negatives)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Text Paraphrasing &amp; Back-Translation:</strong> Running watermarked
                      text through an unwatermarked T5/LLM paraphraser or EN→DE→EN translation
                      rewrites token transitions, collapsing <MathFormula tex="z" /> toward{' '}
                      <MathFormula tex="0" />.
                      <br />
                      <strong>Image Diffusion Regeneration:</strong> Adding small Gaussian noise +
                      re-denoising via VAE/diffusion preserves semantics while wiping pixel-level
                      spectral watermarks (Zhao et al., 2023).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">2. Spoofing Attacks (False Positives)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Token-Frequency Extraction (Jovanovic et al., 2024):</strong> By
                      querying a watermarked API thousands of times with a fixed context prefix, an
                      attacker learns which candidate tokens appear abnormally often (Green list!)
                      and injects them into arbitrary human hate speech so the provider&apos;s own
                      detector claims ownership!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">3. Copyright Opt-Out &amp; TDM Enforcement Limits</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Crawlers respecting <code>robots.txt</code> or C2PA <code>doNotTrain</code>{' '}
                    still face <strong>dataset laundering</strong> (non-compliant scrapers hosting
                    mirrored corpora, or downstream models distilling outputs from models trained on
                    opted-out art). Technical provenance must be paired with audit trails and
                    licensing contracts.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an important theorem by Zhang et al. (2024, &ldquo;Watermarks in the
                Sand&rdquo;): under realistic assumptions where an attacker has access to a quality-preserving
                re-sampler (like a strong paraphraser or diffusion regenerator) and can check
                semantic equivalence, <strong>no</strong> watermark can simultaneously guarantee high
                generation quality and immunity to adaptive scrubbing.
              </p>
              <p>
                How do defenders raise the attacker&apos;s cost? By using{' '}
                <strong>longer context windows</strong> or multi-token hashing (making spoofing
                exponentially harder to learn via queries) and combining watermarks with{' '}
                <strong>semantic / C2PA hard-binding provenance</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'bayes-base-rate-derivation',
          title: 'Why 1% False-Positive Rate Breaks Production: Base-Rate Math',
          subtitle: 'Deriving Positive Predictive Value (PPV) for AI-content detectors',
          tag: 'Formal Derivation',
          takeaway:
            'When true unattributed AI prevalence is 1%, even a 1% FPR detector produces roughly 1 false accusation for every 1 true hit (PPV ≈ 49%).',
          visual: (
            <Derivation
              title="Bayes' Rule Calibration for Watermark & Passive AI Detectors"
              steps={[
                {
                  label: '1. Define Prevalence π, Recall (TPR), and False-Positive Rate (FPR)',
                  tex: '\\pi = P(\\text{AI}), \\quad \\text{TPR} = P(\\hat{Y}=1 \\mid \\text{AI}), \\quad \\text{FPR} = P(\\hat{Y}=1 \\mid \\text{Human})',
                  note: 'Suppose a university grades 100,000 essays where π = 1% (1,000 AI, 99,000 human), TPR = 95%, and FPR = 1%.',
                },
                {
                  label: '2. Apply Bayes Theorem for Positive Predictive Value (PPV)',
                  tex: '\\text{PPV} = P(\\text{AI} \\mid \\hat{Y}=1) = \\frac{\\pi \\cdot \\text{TPR}}{\\pi \\cdot \\text{TPR} + (1 - \\pi) \\cdot \\text{FPR}}',
                  note: 'Precision equals true AI flags divided by ALL flagged essays (true flags + innocent humans falsely flagged).',
                },
                {
                  label: '3. Plug In FPR = 1% (0.01) at 1% Prevalence',
                  tex: '\\text{PPV}_{1\\%} = \\frac{0.01 \\times 0.95}{0.01 \\times 0.95 + 0.99 \\times 0.01} = \\frac{0.0095}{0.0095 + 0.0099} \\approx 49.0\\%',
                  note: '950 true AI essays caught, but 990 innocent students falsely accused! More than half of all alerts are wrong.',
                },
                {
                  label: '4. Calibrate Threshold to FPR = 0.01% (10⁻⁴, z ≥ 3.72)',
                  tex: '\\text{PPV}_{0.01\\%} = \\frac{0.01 \\times 0.90}{0.01 \\times 0.90 + 0.99 \\times 0.0001} = \\frac{0.0090}{0.009099} \\approx 98.9\\%',
                  note: 'Raising z_thresh drops false flags from 990 to ~10 across 99,000 human essays, restoring actionable 98.9% precision.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This calculation explains one of the biggest ethical disasters in 2023–2024 EdTech:
                universities deployed zero-shot perplexity/burstiness AI detectors with{' '}
                <MathFormula tex="1\text{–}4\%" /> FPR (often much higher for non-native English
                writers whose predictable phrasing mimics LLM entropy!) and treated positive flags as
                disciplinary proof.
              </p>
              <Callout kind="pitfall" title="Disparate False Positives on ESL Writers">
                Liang et al. (2023) found commercial zero-shot GPT detectors flagged over 60% of
                TOEFL essays written by non-native English speakers as AI-generated while flagging
                native essays far less often. Keyed statistical watermarks (like SynthID/Kirchenbauer)
                calibrate exact uniform null distributions, avoiding linguistic-style bias—yet still
                require strict <MathFormula tex="10^{-4}" /> or tighter FPR thresholds!
              </Callout>
            </>
          ),
        },
        {
          id: 'detector-calibration-comparison',
          title: 'Comparing Attribution Reliability Across Detector Classes & Check',
          subtitle: 'Observed false-positive rates across production verification mechanisms',
          tag: 'Metrics & Check',
          takeaway:
            'Passive zero-shot classifiers suffer order-of-magnitude higher FPRs than keyed watermarks and cryptographic C2PA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Typical False-Positive Rate (FPR per 100,000 Human Samples — Lower is Better)"
                defaultScale="log"
                items={[
                  {
                    label: 'Passive Zero-Shot Perplexity Classifier',
                    sublabel: 'Sensitive to ESL phrasing & short edits',
                    value: 4500,
                    displayValue: '4,500 / 100k (4.5%)',
                    tone: 'danger',
                  },
                  {
                    label: 'Unwindowed Green-List Watermark (z ≥ 2.5)',
                    sublabel: 'Too loose for enforcement; repetition inflates z',
                    value: 620,
                    displayValue: '620 / 100k (0.62%)',
                    tone: 'warn',
                  },
                  {
                    label: 'Calibrated Keyed Watermark (z ≥ 4.0, Dedup)',
                    sublabel: 'Kirchenbauer / SynthID-Text production threshold',
                    value: 3,
                    displayValue: '3 / 100k (0.003%)',
                    tone: 'accent',
                  },
                  {
                    label: 'C2PA Hardware / CA Trust-List Signature',
                    sublabel: 'Cryptographic verification (barring key theft)',
                    value: 0.1,
                    displayValue: '~0 / 100k (Cryptographic)',
                    tone: 'ok',
                  },
                ]}
                footnote="Log10 scale illustrates the >1,000x FPR gap between passive stylometric detectors and calibrated keyed watermarks."
              />

              <CheckQuestion
                prompt="A social platform processes 10,000,000 daily text posts where 0.5% (50,000) contain watermarked AI propaganda, and uses a detector with TPR = 90% and FPR = 0.5% (z >= 2.58). Roughly how many innocent human posts are falsely labeled AI each day, and what is the detector's PPV?"
                scenario="π = 0.005, 1 − π = 0.995, N = 10,000,000 posts/day."
                options={[
                  {
                    id: 'a',
                    label: '~4,975 false flags/day and PPV ≈ 90.0%',
                    detail: 'Underestimates 0.5% of 9.95M',
                  },
                  {
                    id: 'b',
                    label: '~49,750 false flags/day and PPV ≈ 47.5%',
                    detail: '45,000 true hits vs. 49,750 false flags',
                  },
                  {
                    id: 'c',
                    label: '~500 false flags/day and PPV ≈ 99.0%',
                    detail: 'Assumes FPR = 0.005%',
                  },
                  {
                    id: 'd',
                    label: '~95,000 false flags/day and PPV ≈ 5.0%',
                    detail: 'Double-counts human population',
                  },
                ]}
                correctId="b"
                explanation="True Positives = 50,000 × 0.90 = 45,000. False Positives = 9,950,000 × 0.005 = 49,750. Thus PPV = 45,000 / (45,000 + 49,750) ≈ 47.5%—over half of all enforcement flags hit innocent human posts!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the numbers reveal the operational requirement: at web scale (10M
                posts/day), a seemingly tiny <MathFormula tex="0.5\%" /> FPR generates nearly{' '}
                <strong>50,000 wrongful takedowns every single day</strong>! Production moderation
                must either calibrate <MathFormula tex="z_{\text{thresh}} \ge 4.0\text{–}4.5" /> (FPR{' '}
                <MathFormula tex="\le 3 \times 10^{-5}" />) or treat soft watermarks strictly as
                ranking/review hints rather than automated bans.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'staff-calibration-triage-lab',
      number: '9.2.2',
      title: 'Staff Calibration Lab: Watermark & C2PA Triage',
      depth: 'internals',
      summary:
        'Triage real-world ingestion failures across stripped manifests, spoofed X.509 certificates, and scrubbed passages, and calibrate thresholds in the interactive lab.',
      terms: ['Trust-List Pinning', 'Soft-Binding Recovery', 'Operating Point Calibration'],
      slides: [
        {
          id: 'c2pa-watermark-triage-trace',
          title: 'Staff Production Triage: 4 Real Ingestion Edge Cases',
          subtitle: 'Stepping through exact verification signals when manifests and watermarks conflict',
          tag: 'Production Triage',
          takeaway:
            'Always evaluate Trust-List membership, byte-hash integrity, soft-binding lookup, and calibrated z-thresholds in strict hierarchy.',
          visual: (
            <StateTrace
              title="Media Ingestion Provenance Verifier: Triage Trace"
              columns={['Pipeline Check', 'Observed Signal', 'Triage Interpretation']}
              steps={[
                {
                  label: 'Case 1: Clean Camera Photo',
                  summary: 'Raw photo directly from Leica M11-P / Sony hardware-signed pipeline.',
                  status: 'ok',
                  state: {
                    'JUMBF & c2pa.hash.data': 'Present & SHA-256 MATCH',
                    'X.509 Trust List': 'VALID (Hardware Camera Root)',
                    'Watermark / Soft Binding': 'None (Authentic capture)',
                    'Final UI Badge': 'Verified Camera Capture',
                  },
                },
                {
                  label: 'Case 2: Self-Signed Spoof',
                  summary: 'Adversary attached self-signed C2PA claiming "Breaking News Camera".',
                  status: 'fault',
                  state: {
                    'JUMBF & c2pa.hash.data': 'Present & SHA-256 MATCH',
                    'X.509 Trust List': 'FAILED — Issuer NOT in Trust List!',
                    'Watermark / Soft Binding': 'SynthID Image signal POSITIVE (p=0.999)',
                    'Final UI Badge': 'REJECT Spoofed Claim → Flag Unverified / GenAI',
                  },
                },
                {
                  label: 'Case 3: Stripped CDN Repost',
                  summary: 'AI artwork uploaded to legacy forum that strips EXIF/JUMBF headers.',
                  status: 'normal',
                  state: {
                    'JUMBF & c2pa.hash.data': 'MISSING (Stripped by CDN)',
                    'X.509 Trust List': 'N/A',
                    'Watermark / Soft Binding': 'pHash Soft Binding matched Lab Manifest!',
                    'Final UI Badge': 'Recovered Provenance: AI-Generated',
                  },
                },
                {
                  label: 'Case 4: Short Paraphrased Text',
                  summary: '35-token summary heavily paraphrased by human editor.',
                  status: 'fault',
                  state: {
                    'JUMBF & c2pa.hash.data': 'N/A (Plaintext)',
                    'X.509 Trust List': 'N/A',
                    'Watermark / Soft Binding': 'z = +1.95 (Below z_thresh = 4.0)',
                    'Final UI Badge': 'Insufficient Evidence — Do Not Label AI',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice Case 2 carefully: an engineer who only calls{' '}
                <code>verify_signature(manifest)</code> without checking the{' '}
                <strong>Trust List</strong> will display a green &ldquo;Verified Camera&rdquo;
                checkmark on a self-signed spoof! Always validate the full X.509 certificate chain
                against a pinned Trust List.
              </p>
            </>
          ),
        },
        {
          id: 'chap09-interactive-lab',
          title: 'Interactive Lab: Watermark z-Score Calibration & C2PA Triage',
          subtitle: 'Stress-test token length, scrubbing attacks, base-rate PPV, and C2PA failure modes',
          tag: 'Interactive Lab',
          takeaway:
            'Calibrating z_thresh requires balancing passage length T, scrubbing robustness, and base-rate prevalence π simultaneously.',
          visual: <WatermarkC2paCalibrationLab />,
          notes: (
            <>
              <p>Run these two targeted experiments in the lab above:</p>
              <ol>
                <li>
                  <strong>Tab 1 (Base-Rate Fallacy):</strong> Set Passage Length to{' '}
                  <code>60 tokens</code>, Scrubbing to <code>30%</code>, and AI Prevalence to{' '}
                  <code>1.0%</code>. Watch how lowering <MathFormula tex="z_{\text{thresh}}" /> to{' '}
                  <code>2.1</code> rescues TPR but crashes PPV below <code>50%</code> and spikes
                  false accusations per 100k submissions!
                </li>
                <li>
                  <strong>Tab 2 (C2PA Triage):</strong> Toggle <em>Self-Signed / Untrusted</em> or{' '}
                  <em>Silent Pixel Splice</em> to see how cryptographic checks fail closed, and test
                  how <em>Soft-Binding Lookup</em> rescues attribution after a CDN strips JUMBF
                  headers.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
