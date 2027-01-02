import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function DualLayerProvenanceSvg() {
  return (
    <svg
      viewBox="0 0 820 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-layer synthetic media provenance combining cryptographic C2PA manifests with statistical watermarking across social platform distribution"
    >
      {/* Left: Creation / Capture */}
      <rect x="20" y="25" width="220" height="215" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="130" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Origin (Camera or GenAI)
      </text>
      <rect x="36" y="64" width="188" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="130" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Layer A: C2PA Hard Binding
      </text>
      <text x="130" y="100" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        SHA-256 hash + c2pa.actions
      </text>
      <text x="130" y="116" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Signed by X.509 Trust-List Key
      </text>

      <rect x="36" y="148" width="188" height="74" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="130" y="167" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Layer B: Watermark / Soft Bind
      </text>
      <text x="130" y="184" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Token green-list / SynthID pixels
      </text>
      <text x="130" y="200" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        or perceptual hash in registry
      </text>

      {/* Arrow 1 */}
      <line x1="240" y1="132" x2="290" y2="132" stroke="var(--accent)" strokeWidth="2" />

      {/* Middle: Distribution Hazard */}
      <rect x="290" y="25" width="225" height="215" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="402" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Distribution &amp; Re-encoding
      </text>
      <rect x="306" y="64" width="193" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="402" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Social CDN Strips Metadata!
      </text>
      <text x="402" y="101" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        EXIF / JUMBF bytes removed or
      </text>
      <text x="402" y="117" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        JPEG recompressed → hash breaks
      </text>

      <rect x="306" y="148" width="193" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="402" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Payload Signal Survives
      </text>
      <text x="402" y="185" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Statistical watermark stays in
      </text>
      <text x="402" y="201" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        tokens/pixels + Soft-Binding ID
      </text>

      {/* Arrow 2 */}
      <line x1="515" y1="132" x2="565" y2="132" stroke="var(--accent)" strokeWidth="2" />

      {/* Right: Verifier */}
      <rect x="565" y="25" width="235" height="215" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="682" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Consumer / Platform Verifier
      </text>
      <text x="682" y="76" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Step 1: Verify C2PA + Trust List
      </text>
      <text x="682" y="93" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Cryptographic certainty if intact
      </text>
      <line x1="588" y1="108" x2="776" y2="108" stroke="var(--border)" strokeWidth="1" />
      <text x="682" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Step 2: Soft-Binding Lookup
      </text>
      <text x="682" y="145" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Re-fetch remote manifest via pHash
      </text>
      <line x1="588" y1="160" x2="776" y2="160" stroke="var(--border)" strokeWidth="1" />
      <text x="682" y="180" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Step 3: Watermark z-Score Test
      </text>
      <text x="682" y="197" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Calibrated probabilistic fallback
      </text>
      <text x="682" y="222" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--accent)">
        Defense-in-depth across channels
      </text>
    </svg>
  );
}

function KirchenbauerWatermarkSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kirchenbauer green-list red-list LLM watermarking step hashing previous token with secret key to bias logit sampling"
    >
      {/* Box 1: Previous Token + Secret Key */}
      <rect x="20" y="38" width="170" height="165" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="105" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        1. Seed PRNG
      </text>
      <rect x="34" y="76" width="142" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="105" y="95" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        prev_tok = &ldquo;climate&rdquo;
      </text>
      <text x="105" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        + secret key k
      </text>
      <text x="105" y="146" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        seed = PRF(k, prev_tok)
      </text>
      <text x="105" y="164" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Unpredictable without k
      </text>

      <line x1="190" y1="120" x2="225" y2="120" stroke="var(--accent)" strokeWidth="2" />

      {/* Box 2: Vocabulary Split */}
      <rect x="225" y="38" width="215" height="165" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="332" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        2. Partition Vocab V
      </text>
      <rect x="242" y="78" width="181" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="332" y="98" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Green List G (fraction γ = 0.5)
      </text>
      <text x="332" y="114" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Add +δ to logits (l_i + δ)
      </text>
      <rect x="242" y="136" width="181" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="332" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Red List R (fraction 1 − γ)
      </text>
      <text x="332" y="172" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Logits unchanged (l_i + 0)
      </text>

      <line x1="440" y1="120" x2="475" y2="120" stroke="var(--accent)" strokeWidth="2" />

      {/* Box 3: Sample & Detect */}
      <rect x="475" y="38" width="325" height="165" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="637" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        3. Sample &amp; Zero-Model Detection
      </text>
      <text x="637" y="88" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Low-entropy tokens stay natural (one clear choice);
      </text>
      <text x="637" y="105" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        High-entropy tokens tilt toward Green synonyms!
      </text>
      <rect x="494" y="120" width="287" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="637" y="141" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Detector needs ONLY secret key k + text s:
      </text>
      <text x="637" y="160" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        z = (|s|_G − γT) / sqrt(T · γ · (1 − γ))
      </text>
      <text x="637" y="177" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Human baseline: ~γ fraction Green (z ≈ 0)
      </text>
    </svg>
  );
}

const WATERMARK_PYTHON_CODE = `import hashlib, math

def is_green_token(secret_key: bytes, prev_token: int, cur_token: int, gamma: float = 0.5) -> bool:
    msg = f"{prev_token}:{cur_token}".encode()
    digest = hashlib.sha256(secret_key + msg).digest()
    # Map 64-bit prefix uniformly into [0, 1)
    u = int.from_bytes(digest[:8], "big") / (1 << 64)
    return u < gamma

def watermark_z_score(tokens: list[int], secret_key: bytes, gamma: float = 0.5) -> float:
    T = len(tokens) - 1
    if T <= 0:
        return 0.0
    green_count = sum(
        1 for t in range(1, len(tokens))
        if is_green_token(secret_key, tokens[t - 1], tokens[t], gamma)
    )
    std = math.sqrt(T * gamma * (1.0 - gamma))
    return (green_count - gamma * T) / std`;

export const cryptographicProvenanceWatermarkingTopic: Topic = {
  id: 'cryptographic-provenance-and-watermarking',
  number: '9.1',
  title: 'Synthetic Media Attribution, C2PA Provenance & Statistical Watermarking',
  summary:
    'Combine cryptographic C2PA manifests and Trust Lists with statistical LLM and diffusion watermarking (Kirchenbauer green/red lists and SynthID), and calibrate z-score detection.',
  status: 'ready',
  sections: [
    {
      id: 'attribution-crisis-and-provenance-layers',
      number: '9.1.1',
      title: 'The Attribution Crisis, Dataset Consent & Provenance Layers',
      depth: 'concept',
      summary:
        'Why synthetic media attribution requires both cryptographic provenance and statistical payload watermarks, plus how dataset consent opt-outs operate.',
      terms: [
        'Content Provenance',
        'Hard Binding (C2PA)',
        'Soft Binding',
        'Statistical Watermark',
        'Dataset Opt-Out (TDM)',
      ],
      slides: [
        {
          id: 'provenance-motivating-dilemma',
          title: 'Who Made This Image or Audio Clip? The Attribution Crisis',
          subtitle: 'Every core media provenance and dataset consent term defined on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Cryptographic provenance proves who signed a file when metadata survives; statistical watermarks embed signals inside the pixels or tokens themselves.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Motivating Dilemma:</strong> During an election week, a shocking
                  video clip circulates on social media. A journalist asks: <em>Was this captured by
                  a real camera, edited with AI inpainting, or synthesized from scratch?</em>{' '}
                  Standard EXIF metadata is trivial to forge or strip, and visual inspection no
                  longer works.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Hard Binding vs. Soft Binding</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Cryptographic Hard Binding (C2PA):</strong> Signs a SHA-256 hash of
                      exact media bytes alongside an edit log (<code>c2pa.actions</code>). Breaks
                      immediately if <em>any</em> pixel changes or a CDN strips metadata.
                      <br />
                      <strong>Soft Binding:</strong> Embeds an imperceptible watermark or stores a
                      perceptual hash (pHash) in a lookup registry so provenance can be recovered
                      after compression or metadata removal.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Dataset Consent &amp; Opt-Out Standards</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Crawler / TDM Opt-Outs:</strong> Signals like <code>robots.txt</code>,
                      HTTP <code>TDM-Reservation</code> (EU DSM Directive), and C2PA{' '}
                      <code>c2pa.training-mining</code> assertions declare whether creators prohibit
                      AI training—often tracked via registries like Spawning (<code>ai.txt</code>).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Why &ldquo;AI-Generated&rdquo; Labels Alone Are Insufficient</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Bad actors can run unwatermarked open-weight models or strip tags. Therefore,
                    modern authentication pairs <strong>affirmative proof of authentic capture</strong>{' '}
                    (hardware-signed camera C2PA) with <strong>responsible generator labeling</strong>{' '}
                    (C2PA + watermark).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the crucial paradigm shift in media trust: early tools tried to build
                &ldquo;AI detectors&rdquo; that guess whether a random image is fake from visual
                artifacts. As generative quality converged toward photorealism, passive artifact
                detectors hit high false-positive rates and broke on every new model release.
              </p>
              <p>
                Industry standards (C2PA, Content Credentials, SynthID) therefore shift toward{' '}
                <strong>proactive provenance</strong>: embedding cryptographic signatures and
                secret-key watermarks <em>at generation or capture time</em>.
              </p>
            </>
          ),
        },
        {
          id: 'dual-layer-provenance-diagram',
          title: 'Two-Layer Provenance Across Social Distribution',
          subtitle: 'How C2PA hard bindings, soft-binding registries, and watermarks cover each other',
          tag: 'Architecture',
          takeaway:
            'C2PA delivers cryptographic certainty until metadata is stripped; soft bindings and watermarks survive re-encoding as probabilistic fallbacks.',
          visual: <DualLayerProvenanceSvg />,
          notes: (
            <>
              <p>Follow a media asset from left to right across the pipeline:</p>
              <ol>
                <li>
                  <strong>Stage 1 (Origin):</strong> Either a hardware camera (with secure-enclave
                  signing key) or a GenAI API attaches a signed C2PA manifest <em>and</em> computes a
                  soft-binding perceptual fingerprint / invisible watermark.
                </li>
                <li>
                  <strong>Stage 2 (Distribution Hazard):</strong> Almost all legacy social platforms
                  strip EXIF/JUMBF headers and re-encode JPEG/MP4 streams to save bandwidth,
                  shattering the C2PA SHA-256 byte hash.
                </li>
                <li>
                  <strong>Stage 3 (Layered Verification):</strong> Verifiers check C2PA first; when
                  stripped, they fall back to querying the soft-binding registry by perceptual hash
                  or running the statistical watermark hypothesis test.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'provenance-layer-tradeoffs-check',
          title: 'Limits of Single-Layer Attribution & Check',
          subtitle: 'Why metadata-only C2PA or watermark-only designs fail in isolation',
          tag: 'Concept Check',
          takeaway:
            'C2PA identifies the signer but breaks on re-encoding; watermarks survive re-encoding but cannot authenticate human camera photos on their own.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Side-by-Side Comparison: C2PA vs. Watermarking</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Property</th>
                      <th>C2PA Cryptographic Manifest</th>
                      <th>Statistical Watermark (LLM / Diffusion)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Identifies Specific Signer?</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>Yes (X.509 Certificate Chain)</td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>Usually Model-Key Only (No PKI)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Survives Screenshot / Metadata Strip?</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>No (Hard hash breaks)</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>Often (Until heavy paraphrase/crop)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Works on Text (Plain Copy-Paste)?</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>No (Plaintext has no JUMBF box)</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>Yes (Encoded in token choice)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Zero False Positives?</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>Yes (Signature verification)</td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>No (Statistical p-value tail)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <CheckQuestion
                prompt="A photojournalism platform wants to prove that a raw news photo was captured by a physical camera and never altered, even if downloaded locally for archival verification. Why does statistical watermarking alone fail this goal?"
                scenario="Photo is edited by an adversary or generated by an unwatermarked open-weight model."
                options={[
                  {
                    id: 'a',
                    label: 'Absence of an AI watermark does not prove real camera capture, and watermarks lack PKI identity binding to a physical camera key',
                    detail: 'Unwatermarked fakes and stripped files both lack watermarks',
                  },
                  {
                    id: 'b',
                    label: 'Statistical watermarks violate the C2PA JUMBF container specification',
                    detail: 'C2PA explicitly supports soft bindings',
                  },
                  {
                    id: 'c',
                    label: 'SHA-256 hashes cannot be computed over RAW camera sensor files',
                    detail: 'SHA-256 hashes arbitrary byte arrays',
                  },
                  {
                    id: 'd',
                    label: 'Watermarking requires publishing the secret key k in DNS TXT records',
                    detail: 'Secret key k is kept private by detector',
                  },
                ]}
                correctId="a"
                explanation="Proving authenticity requires an affirmative cryptographic signature from a trusted camera hardware key (C2PA). Relying on the absence of an AI watermark fails whenever an unwatermarked generator or scrubber is used."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice row 3 of the table: for <strong>plain text</strong> copied into Slack, emails,
                or Word docs, there is no container header to attach a C2PA manifest! Statistical
                token-level watermarking is currently the primary mechanism that travels inside raw
                copied text.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'c2pa-manifests-and-kirchenbauer-synthid',
      number: '9.1.2',
      title: 'C2PA Manifests, Trust Lists & Statistical Watermarking (Kirchenbauer & SynthID)',
      depth: 'mechanism',
      summary:
        'Inspect C2PA JUMBF manifests and X.509 Trust Lists, derive the Kirchenbauer green/red list z-score and SynthID tournament sampling, and compute detection power by hand.',
      terms: [
        'C2PA JUMBF Manifest',
        'X.509 Trust List',
        'Kirchenbauer Green/Red List',
        'SynthID Tournament Sampling',
        'One-Proportion z-Score',
      ],
      slides: [
        {
          id: 'c2pa-manifest-internals',
          title: 'Inside a C2PA Manifest & Why Trust Lists Matter',
          subtitle: 'JUMBF boxes, assertions, cryptographic claims, and X.509 certificate pinning',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'A mathematically valid C2PA signature is worthless unless the signing certificate chains to an audited C2PA Trust List.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Anatomy of a C2PA Manifest Store (Embedded JUMBF Box)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem', fontSize: '0.82rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>1. Assertions:</strong> Structured JSON/CBOR statements attached to the
                    asset: <code>c2pa.hash.data</code> (SHA-256 over media byte ranges excluding the
                    JUMBF box), <code>c2pa.actions</code> (created / cropped / GenAI inpainted), and{' '}
                    <code>c2pa.training-mining</code> (doNotTrain flags).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>2. Claim &amp; Signature (COSE):</strong> A manifest hashes all its
                    assertions into a single <strong>Claim</strong>, signs it with an{' '}
                    <strong>X.509 certificate</strong> (ECDSA P-256 / Ed25519), and includes an RFC
                    3161 trusted timestamp. Edits append a new manifest referencing the parent
                    ingredient hash!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-banner lab-banner--danger">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Critical Security Invariant — The Trust List Problem:</strong> Anyone can
                    generate a fresh keypair and sign a C2PA manifest claiming{' '}
                    <em>&ldquo;Captured by Reuters Nikon Z9.&rdquo;</em> The cryptographic signature
                    will verify as <code>VALID</code>! Provenance therefore relies on curated{' '}
                    <strong>C2PA Trust Lists</strong> (similar to browser Root CA stores) vetting
                    which hardware cameras and AI labs hold trusted signing certs.
                  </span>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Privacy Risk in Naive C2PA</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Recording GPS coordinates, device serials, or full edit prompts inside
                    assertions can dox whistleblowers or leak trade secrets. C2PA supports{' '}
                    <strong>redacting</strong> sensitive ingredient assertions while preserving the
                    outer hardware signature chain.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of C2PA like HTTPS certificates plus Git commit history: every edit creates a
                new signed commit (Manifest) pointing to the previous asset (Ingredient). If a
                verified newsroom crops a photo, the viewer sees both the original camera signature
                and the newsroom&apos;s crop assertion.
              </p>
            </>
          ),
        },
        {
          id: 'kirchenbauer-and-synthid-mechanism',
          title: 'LLM & Image Watermarking: Kirchenbauer Green/Red Lists & SynthID',
          subtitle: 'Injecting a verifiable statistical bias without destroying text fluency',
          tag: 'Mechanism',
          takeaway:
            'Kirchenbauer biases green-list token logits by +δ; SynthID uses tournament sampling to eliminate average-quality distortion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KirchenbauerWatermarkSvg />

              <div className="panel-box">
                <div className="panel-box-title">Key Equations &amp; 2024–2025 SOTA Evolution (SynthID-Text)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem', fontSize: '0.81rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>Kirchenbauer et al. (2023):</strong> Hash previous{' '}
                    <MathFormula tex="h" /> tokens with key <MathFormula tex="k" /> to split vocab{' '}
                    <MathFormula tex="V" /> into Green <MathFormula tex="G" /> (size{' '}
                    <MathFormula tex="\gamma |V|" />) and Red <MathFormula tex="R" />. Add{' '}
                    <MathFormula tex="+\delta" /> to Green logits before softmax. Detector checks:
                    <MathFormula tex="z = \frac{|s|_G - \gamma T}{\sqrt{T\,\gamma(1-\gamma)}}" display />
                    where <MathFormula tex="|s|_G" /> is observed Green count and <MathFormula tex="T" /> is scored tokens.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>SynthID-Text (Dathathri et al., Nature 2024):</strong> Replaces additive
                    logit shifts with <strong>Tournament Sampling</strong>: draws candidate tokens
                    from the true unwatermarked distribution and runs multi-round pairwise matches
                    seeded by key <MathFormula tex="k" />. Achieves <strong>non-distortionary</strong>{' '}
                    expected token probabilities on single responses while staying undetectable
                    without <MathFormula tex="k" />! For images/audio, <strong>SynthID Image</strong>{' '}
                    embeds frequency-domain perturbations invisible to humans.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Kirchenbauer watermarking preserves factual accuracy on deterministic
                tokens: if the prompt is <em>&ldquo;The capital of France is&rdquo;</em>, the model
                assigns logit <MathFormula tex="18.0" /> to <code>Paris</code> and{' '}
                <MathFormula tex="1.0" /> to <code>Lyon</code>. Even if <code>Paris</code> lands on
                the Red list and <code>Lyon</code> gets <MathFormula tex="+\delta = +2.0" /> (to{' '}
                <MathFormula tex="3.0" />), <code>Paris</code> still wins overwhelmingly! The
                watermark naturally hides inside <strong>high-entropy</strong> moments (word choices,
                transitions, phrasing) where multiple synonyms have similar probabilities.
              </p>
            </>
          ),
        },
        {
          id: 'watermark-worked-zscore-math',
          title: 'Worked Math: Watermark z-Score Calibration on Essays vs. Tweets',
          subtitle: 'Hand-calculating Green-list z-scores and seeing why short text fails',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'A 75% green rate yields z = +5.00 on a 100-token essay (p ≈ 2.9e-7) but only z = +2.00 on a 16-token tweet.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Setup: Green-List Fraction γ = 0.50, Detection Threshold z ≥ 4.00 (One-Sided FPR = 0.0032%)
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Test Passage</th>
                      <th>Scored Tokens T</th>
                      <th>Null Mean γT</th>
                      <th>Null Std √(Tγ(1−γ))</th>
                      <th>Observed Green |s|_G</th>
                      <th>z-Score &amp; Decision</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Case A: Human Essay</td>
                      <td className="mono">100</td>
                      <td className="mono">50.0</td>
                      <td className="mono">√25 = 5.0</td>
                      <td className="mono">58 (58%)</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>
                        z = (58−50)/5 = <strong>+1.60</strong> (Human)
                      </td>
                    </tr>
                    <tr className="state-trace-row changed">
                      <td style={{ fontWeight: 600 }}>Case B: Watermarked Essay</td>
                      <td className="mono">100</td>
                      <td className="mono">50.0</td>
                      <td className="mono">√25 = 5.0</td>
                      <td className="mono">75 (75%)</td>
                      <td className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                        z = (75−50)/5 = <strong>+5.00</strong> (Flagged AI!)
                      </td>
                    </tr>
                    <tr className="state-trace-row fault">
                      <td style={{ fontWeight: 600 }}>Case C: Watermarked Tweet</td>
                      <td className="mono">16</td>
                      <td className="mono">8.0</td>
                      <td className="mono">√4 = 2.0</td>
                      <td className="mono">12 (75%)</td>
                      <td className="mono" style={{ color: 'var(--warn)', fontWeight: 700 }}>
                        z = (12−8)/2 = <strong>+2.00</strong> (Missed!)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Reducing the Threshold to Catch Tweets Breaks Production</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    If you lower the threshold to <span className="mono">z ≥ 2.00</span> to catch
                    Case C, the one-sided Normal tail probability jumps to{' '}
                    <MathFormula tex="\Phi(-2.0) = 2.28\%" />! Across 1,000,000 human social posts,
                    you would falsely accuse <strong>22,800 human authors</strong>.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Key Scaling Law:</strong> Because <MathFormula tex="z \propto \sqrt{T}" />,
                    doubling detection confidence requires <strong>4× more tokens</strong>. Short
                    sentences and low-entropy code snippets cannot carry strong statistical
                    watermarks.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Also watch out for <strong>duplicated n-grams</strong> in real detectors: if an LLM
                loops the phrase &ldquo;very good very good very good&rdquo;, scoring repeated{' '}
                <MathFormula tex="(\text{prev}, \text{cur})" /> pairs multiple times artificially
                inflates <MathFormula tex="z" />! Production detectors deduplicate repeated context
                windows (Window-hashed deduplication, Fernandez et al. 2023) before computing{' '}
                <MathFormula tex="T" /> and <MathFormula tex="|s|_G" />.
              </p>
            </>
          ),
        },
        {
          id: 'watermark-code-and-check',
          title: 'Implementing a Kirchenbauer Detector & Check',
          subtitle: 'Zero-model-access verification using keyed SHA-256 green-list membership',
          tag: 'Code & Check',
          takeaway:
            'Detection runs in O(T) time using only the secret key and token IDs, without loading LLM weights.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Keyed Green-List Watermark Detector"
                filename="watermark_detector.py"
                language="python"
                code={WATERMARK_PYTHON_CODE}
                steps={[
                  {
                    title: 'Keyed Pseudorandom Partitioning',
                    lines: [3, 4, 5, 6, 7, 8],
                    tag: 'PRF Seed',
                    explanation:
                      'Combines secret_key with (prev_token, cur_token) via SHA-256 so anyone without secret_key cannot predict which tokens belong to the Green list.',
                  },
                  {
                    title: 'Count Green Tokens Across Sequence',
                    lines: [14, 15, 16, 17],
                    tag: 'Scoring',
                    explanation:
                      'Iterates over each bigram transition in O(T) time without ever needing GPU inference or LLM model weights.',
                  },
                  {
                    title: 'Normalize into Standard Normal z-Score',
                    lines: [18, 19],
                    tag: 'Hypothesis Test',
                    explanation:
                      'Subtracts expected null count γT and divides by binomial standard deviation sqrt(T·γ·(1−γ)) to output a calibrated z-score.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="A developer proposes making their LLM watermark 'publicly verifiable by anyone' by publishing the secret key k in open source, while keeping the generator model private. What happens immediately once k is public?"
                scenario="Detector code uses is_green_token(secret_key, prev_tok, cur_tok)."
                options={[
                  {
                    id: 'a',
                    label: 'z-scores double for all human-written essays automatically',
                    detail: 'Expected human rate stays γ regardless of key secrecy',
                  },
                  {
                    id: 'b',
                    label: 'Attackers can both scrub the watermark trivially (replacing Green tokens with Red synonyms) and spoof fake watermarks onto human text',
                    detail: 'Breaks both robustness and spoofing resistance',
                  },
                  {
                    id: 'c',
                    label: 'C2PA Trust Lists revoke the model X.509 certificate automatically',
                    detail: 'C2PA keys and watermark keys are independent',
                  },
                  {
                    id: 'd',
                    label: 'The model perplexity collapses to zero during generation',
                    detail: 'Key visibility does not alter generator logits',
                  },
                ]}
                correctId="b"
                explanation="If k is public, any attacker can compute the exact Green/Red partition for every token—allowing trivial single-token scrubbing (swap Green for Red) and watermark spoofing (rewrite human text using Green synonyms)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                This public-detection vs. secrecy dilemma is why production watermarking APIs (like
                SynthID Text) expose a hosted verification endpoint (rate-limited, often returning
                confidence buckets rather than exact raw <MathFormula tex="z" /> values) instead of
                distributing the secret key <MathFormula tex="k" />—while cryptographic public
                verification is handled separately by C2PA asymmetric signatures!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
