import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function ContextualIntegritySvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Nissenbaum Contextual Integrity five-parameter information flow diagram showing Subject, Sender, Recipient, Attribute, and Transmission Principle"
    >
      <defs>
        <marker id="ciArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="12" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Nissenbaum&apos;s Contextual Integrity: Privacy = Appropriate Information Flow (All 5 Parameters Must Align)
      </text>

      <rect x="30" y="56" width="132" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="96" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">1. Data Subject</text>
      <text x="96" y="97" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Who the info is about</text>
      <text x="96" y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">(e.g., Patient Alice)</text>

      <rect x="182" y="56" width="132" height="66" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="248" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">2. Sender</text>
      <text x="248" y="97" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Party transmitting data</text>
      <text x="248" y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">(e.g., Health App)</text>

      <line x1="316" y1="89" x2="344" y2="89" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ciArr)" />

      <rect x="346" y="56" width="144" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="418" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">3. Attribute / Type</text>
      <text x="418" y="97" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Nature of the record</text>
      <text x="418" y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">(e.g., Blood Glucose)</text>

      <line x1="492" y1="89" x2="520" y2="89" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ciArr)" />

      <rect x="522" y="56" width="132" height="66" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="588" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">4. Recipient</text>
      <text x="588" y="97" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Who receives the data</text>
      <text x="588" y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">(Doctor vs. Ad Broker!)</text>

      <rect x="674" y="56" width="116" height="66" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="732" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">5. Principle</text>
      <text x="732" y="97" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Conditions of flow</text>
      <text x="732" y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">(Confidential / Need)</text>

      <rect x="30" y="138" width="760" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="159" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Key Insight: Privacy is NOT mere secrecy (&quot;hide everything&quot;) or blind TLS encryption.
      </text>
      <text x="410" y="177" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Sending Alice&apos;s glucose readings over TLS to her endocrinologist preserves Contextual Integrity; sending the exact same TLS payload to an ad broker violates it.
      </text>
    </svg>
  );
}

function CryptoShredSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Cryptographic erasure key hierarchy: Master KEK wraps per-user DEKs in KMS, which encrypt data across OLTP, Kafka, Iceberg, and WORM backups"
    >
      <defs>
        <marker id="csArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="236" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="132" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        1. KMS Key Hierarchy
      </text>
      <rect x="32" y="52" width="200" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="132" y="71" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">Tenant / Master KEK</text>
      <text x="132" y="87" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Hardware HSM Root Key</text>

      <rect x="32" y="114" width="200" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="132" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">Per-User DEK_u42</text>
      <text x="132" y="153" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">DSAR Erase =&gt; Destroy DEK_u42!</text>

      <line x1="252" y1="143" x2="288" y2="102" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#csArr)" />

      <rect x="290" y="14" width="516" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="548" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Encrypted Payloads Across Immutable &amp; Distributed Storage
      </text>

      <rect x="308" y="54" width="150" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="383" y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Kafka Event Log</text>
      <text x="383" y="93" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">AEAD(DEK_u42, event)</text>

      <rect x="474" y="54" width="154" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="551" y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Iceberg Parquet</text>
      <text x="551" y="93" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">AEAD(DEK_u42, PII cols)</text>

      <rect x="644" y="54" width="146" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="717" y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">WORM Backups</text>
      <text x="717" y="93" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">30-day immutable tape/S3</text>

      <rect x="308" y="124" width="482" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="549" y="144" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Deleting DEK_u42 in KMS renders ALL copies cryptographically irrecoverable in &lt; 100 ms!
      </text>
      <text x="549" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Caveat: Never leak plaintext PII inside unencrypted Kafka keys, S3 filenames, or search indexes.
      </text>
    </svg>
  );
}

function PetsArchitectureMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="PETs Architecture Decision Matrix mapping Input Privacy (MPC/PSI, FHE, TEEs) versus Output Privacy (Differential Privacy) and Clean Rooms"
    >
      <rect x="14" y="12" width="388" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="208" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Input Privacy (Hides Raw Inputs During Compute)
      </text>
      <rect x="28" y="48" width="360" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="208" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">MPC / PSI (Multi-Party Compute / Set Intersection)</text>
      <text x="208" y="81" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Trust: Non-colluding parties · Great for cross-org joins &amp; ad attribution</text>

      <rect x="28" y="98" width="360" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="208" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">FHE (Fully Homomorphic Encryption)</text>
      <text x="208" y="131" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Trust: Cryptographic (1 server) · 1,000x-10,000x compute overhead</text>

      <rect x="28" y="148" width="360" height="42" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="208" y="166" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">TEEs (SGX / TDX / H100 Confidential Compute)</text>
      <text x="208" y="181" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Trust: Hardware silicon + attestation · Near-native speed; watch side-channels</text>

      <rect x="418" y="12" width="388" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="612" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Output Privacy &amp; Governance Layer
      </text>
      <rect x="432" y="48" width="360" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Differential Privacy (DP)</text>
      <text x="612" y="85" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Input privacy tools (MPC/FHE/TEE) do NOT stop output inversion!</text>
      <text x="612" y="100" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Pair them with DP when releasing aggregates or trained models.</text>

      <rect x="432" y="120" width="360" height="70" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="612" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">Data Clean Rooms (Snowflake / AWS / Ads)</text>
      <text x="612" y="157" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Access-controlled SQL sandbox (policies + query templates + DP).</text>
      <text x="612" y="173" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Still trusts the clean-room operator unless backed by MPC or TEEs!</text>
    </svg>
  );
}

export const contextualIntegrityClassificationPetsTopic: Topic = {
  id: 'contextual-integrity-classification-pets',
  number: '6.1',
  title: 'Contextual Integrity, Crypto-Shredding & PETs Architecture',
  summary:
    'Nissenbaum’s Contextual Integrity and Cavoukian’s Privacy-by-Design, data classification and cryptographic erasure, and selecting among DP, MPC/PSI, FHE, TEEs, and Clean Rooms.',
  status: 'ready',
  sections: [
    {
      id: 'contextual-integrity-pbd',
      number: '6.1.1',
      title: 'Contextual Integrity & Privacy-by-Design Foundations',
      depth: 'concept',
      summary:
        'Why privacy engineering defines appropriate contextual information flows rather than absolute secrecy, and how Privacy-by-Design translates ethics into architecture.',
      terms: ['Contextual Integrity', 'Transmission Principle', 'Privacy-by-Design', 'Data Minimization', 'Purpose Limitation'],
      slides: [
        {
          id: 'ethics-6-1-1-primer',
          title: 'Why Encryption & Consent Banners Fail: Contextual Integrity Vocab',
          subtitle: 'Privacy breaks when data crosses social boundaries without matching norms',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Privacy is not "keeping secrets in a vault"—it is ensuring data flows honor the Subject, Sender, Recipient, Attribute, and Transmission Principle of their context.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.86rem' }}>
                <span>
                  <strong>Motivating Scenario:</strong> A reproductive health app uses TLS 1.3 in transit, AES-256 at rest, and a 40-page privacy policy—yet streams &quot;user tapped period start&quot; SDK events to ad-targeting brokers. Security engineers said <em>&quot;it&apos;s encrypted!&quot;</em>; users rightly called it a severe privacy violation.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Contextual Integrity (Nissenbaum, 2004)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A framework defining privacy as <strong>appropriate flow of personal information</strong> governed by 5 explicit parameters: <strong>Data Subject</strong>, <strong>Sender</strong>, <strong>Recipient</strong>, <strong>Attribute</strong>, and <strong>Transmission Principle</strong>. Change any one parameter improperly and privacy fails.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Privacy-by-Design (Cavoukian, 1995)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Engineering privacy into system defaults and schemas <em>before</em> writing code (proactive, not bolted-on compliance tickets), ensuring privacy is the default setting without sacrificing core functionality.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Data Minimization</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Collect and retain <strong>only</strong> the minimum fields and precision strictly required for the stated task (e.g., store a boolean <code>is_over_21</code> or 5-year age bracket instead of an exact birth date).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Purpose Limitation</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Data collected for purpose A (e.g., 2FA fraud login security) must be technically prevented—via ACLs, lineage gates, and separate pipelines—from silently leaking into purpose B (ad targeting or LLM pretraining).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Traditional security engineering asks: <em>&quot;Is the channel confidential against outsiders?&quot;</em> That lens misses half of modern privacy engineering. In the health app failure, no hacker broke AES-256—the <strong>first-party developer</strong> intentionally reused medical events for advertising.
              </p>
              <p>
                Helen Nissenbaum&apos;s <strong>Contextual Integrity (CI)</strong> gives engineers a precise specification language to catch this before shipping: every API endpoint or event topic must declare all 5 parameters, and any pipeline reuse must verify whether the <strong>Recipient</strong> and <strong>Transmission Principle</strong> still match user expectations.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-6-1-1-diagram',
          title: 'The Five Parameters of Contextual Integrity',
          subtitle: 'Inspecting why changing a single parameter turns a safe flow into a breach',
          tag: 'Visual Diagram',
          visual: <ContextualIntegritySvg />,
          notes: (
            <>
              <p>
                Walk across the five boxes in the diagram: <strong>1. Data Subject</strong> (the person the record describes), <strong>2. Sender</strong> (the service emitting the payload), <strong>3. Attribute</strong> (the information type, such as blood glucose or coarse location), <strong>4. Recipient</strong> (who can read or join it), and <strong>5. Transmission Principle</strong> (the constraint on the transfer, e.g., <em>with physician confidentiality</em>, <em>only under warrant</em>, or <em>never resold</em>).
              </p>
              <p>
                Notice how cleanly this connects to microservice architecture: in your codebase, a Kafka topic or RPC endpoint is an information flow! When an analytics team subscribes to a <code>fraud-phone-verification</code> topic to enrich marketing profiles, the Subject, Sender, and Attribute didn&apos;t change—but the <strong>Recipient</strong> and <strong>Transmission Principle</strong> changed silently, violating Purpose Limitation.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-6-1-1-worked',
          title: 'Worked Example: Evaluating Two Telemetry Flows Under CI',
          subtitle: 'Comparing appropriate operational telemetry against an out-of-context repurpose',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Flow A: Appropriate (Passes CI)</div>
                <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                  <div className="kv-row"><span>Subject</span><strong>Signed-in User #881</strong></div>
                  <div className="kv-row"><span>Sender</span><strong>Auth Service</strong></div>
                  <div className="kv-row"><span>Attribute</span><strong>2FA SMS Phone Number</strong></div>
                  <div className="kv-row"><span>Recipient</span><strong>SMS Gateway + Fraud Guard</strong></div>
                  <div className="kv-row"><span>Principle</span><strong>Confidential, 24h TTL, security-only</strong></div>
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Flow B: Violation (Fails CI)</div>
                <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                  <div className="kv-row"><span>Subject</span><strong>Signed-in User #881</strong></div>
                  <div className="kv-row"><span>Sender</span><strong>Auth Service</strong></div>
                  <div className="kv-row"><span>Attribute</span><strong>2FA SMS Phone Number</strong></div>
                  <div className="kv-row"><span>Recipient</span><strong>Ad Lookalike Uploader</strong></div>
                  <div className="kv-row"><span>Principle</span><strong>Monetization without explicit opt-in</strong></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This exact pattern (Flow B) led to multi-million-dollar FTC enforcement actions when companies used security-collected 2FA phone numbers for ad targeting. Both flows used identical hashing/TLS infrastructure, proving that <strong>crypto hygiene does not substitute for Contextual Integrity &amp; Purpose Limitation</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-6-1-1-check',
          title: 'Privacy-by-Design Principles & Retrieval Check',
          subtitle: 'Embedding defaults, end-to-end lifecycle security, and non-zero-sum design',
          tag: 'Principles & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="invariant" title="Cavoukian’s 7 Privacy-by-Design Principles (Engineering Summary)">
                1. Proactive not Reactive · 2. Privacy as the Default Setting (opt-in, not opt-out) · 3. Embedded into Architecture · 4. Positive-Sum (security + privacy + utility, no false trade-offs) · 5. End-to-End Lifecycle Protection (collect-to-shred) · 6. Visibility &amp; Transparency · 7. Respect for User Privacy.
              </Callout>

              <CheckQuestion
                prompt="A cloud team ships an authentication service where users enter their phone number solely for 2FA account recovery. Six months later, Growth Engineering connects that database column to an ad-retargeting pipeline using SHA-256 hashing. Which Privacy-by-Design and Contextual Integrity invariants were violated?"
                options={[
                  { id: 'a', label: 'Only asymmetric key rotation, because SHA-256 is an unkeyed hash' },
                  { id: 'b', label: 'Differential Privacy composition, because 2FA queries exceeded epsilon = 1' },
                  { id: 'c', label: 'Non-repudiation, because users cannot prove they received the SMS' },
                  { id: 'd', label: 'Purpose Limitation & Contextual Integrity (changed Recipient and Transmission Principle for security-collected PII)' },
                ]}
                correctId="d"
                explanation="Even if hashed with SHA-256 (which is easily reversed for low-entropy 10-digit phone numbers anyway), repurposing security 2FA phone numbers for ad targeting changes the Recipient and Transmission Principle, violating Contextual Integrity and GDPR/FTC Purpose Limitation."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also the classic engineering trap hidden in that prompt: hashing a 10-digit phone number with SHA-256 gives virtually zero anonymization because an attacker can hash all <MathFormula tex="10^{10}" /> possible US/regional numbers in minutes on a single GPU!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'classification-ttl-cryptoshred',
      number: '6.1.2',
      title: 'Data Classification, TTL Retention & Cryptographic Erasure',
      depth: 'mechanism',
      summary:
        'Tiering PII, SPII, and quasi-identifiers, enforcing automated storage TTLs, and implementing cryptographic erasure (crypto-shredding) across immutable logs and backups.',
      terms: ['SPII', 'Quasi-Identifier', 'TTL Retention', 'Cryptographic Erasure', 'DEK / KEK Envelope'],
      slides: [
        {
          id: 'ethics-6-1-2-tiers',
          title: 'Data Classification Tiers & Automated TTL Enforcement',
          subtitle: 'You cannot govern, expire, or delete what your schemas have not classified',
          tag: 'Classification',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Four Production Privacy Tiers</div>
                <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                  <div className="kv-row">
                    <span style={{ color: 'var(--danger)', fontWeight: 700 }}>Tier 0 — SPII (Sensitive PII)</span>
                    <span>SSN, biometrics, health, precise GPS, auth tokens</span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--warn)', fontWeight: 700 }}>Tier 1 — Direct PII</span>
                    <span>Full name, email, phone, IP address, device IDFA</span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Tier 2 — Quasi-Identifiers</span>
                    <span>ZIP + DOB + gender, timestamp + merchant, user-agent</span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--ok)', fontWeight: 700 }}>Tier 3 — Public / DP Aggregate</span>
                    <span>Noisy cohort counts, public catalog SKUs</span>
                  </div>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">TTL &amp; Retention Policies by Tier</div>
                <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                  <div className="kv-row">
                    <span>Raw IP / Session Logs</span>
                    <strong className="mono">TTL 7–30 days (auto-purge)</strong>
                  </div>
                  <div className="kv-row">
                    <span>Audit / Financial Invoices</span>
                    <strong className="mono">7 yrs (legal hold isolated!)</strong>
                  </div>
                  <div className="kv-row">
                    <span>ML Training Snapshots</span>
                    <strong className="mono">TTL 90d or DP-protected</strong>
                  </div>
                  <div className="kv-row">
                    <span>Orphan / Unlabeled Columns</span>
                    <strong className="mono" style={{ color: 'var(--danger)' }}>Fail CI build!</strong>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every real-world privacy breach starts with &quot;dark data&quot;: debug logs, forgotten S3 dumps, or unannotated JSON blobs containing Tier-0/Tier-1 fields with infinite retention. Classifying every column in Protobuf/Avro/SQL schemas into explicit tiers lets infrastructure enforce <strong>automated TTLs</strong> (e.g., S3 Lifecycle Rules, Kafka <code>retention.ms</code>, Iceberg partition drops) so stale PII disappears automatically without manual tickets.
              </p>
              <p>
                Notice Tier 2 (<strong>Quasi-Identifiers</strong>): as Sweeney proved in 1997 (87% of US citizens uniquely identified by 5-digit ZIP, gender, and birth date), joining Tier-2 fields re-identifies people just as effectively as Tier-1 names!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-6-1-2-shred',
          title: 'Cryptographic Erasure (Crypto-Shredding) Across Immutable Stores',
          subtitle: 'Making append-only logs and WORM backups forget in milliseconds',
          tag: 'Mechanism',
          visual: <CryptoShredSvg />,
          notes: (
            <>
              <p>
                Modern infrastructure loves immutability: Kafka append-only segments, Iceberg Parquet objects in S3, and 30-day Write-Once-Read-Many (WORM) ransomware-proof backups cannot be mutated in place on every user deletion request.
              </p>
              <p>
                <strong>Cryptographic Erasure (Crypto-Shredding)</strong> solves this by encrypting each user&apos;s (or tenant&apos;s) PII payloads with a dedicated <strong>Data Encryption Key (<MathFormula tex="\text{DEK}_u" />)</strong> stored inside a central KMS, wrapped by a master KEK. All immutable backups and Kafka segments store only the AEAD ciphertext. When user <MathFormula tex="u" /> invokes GDPR Art. 17 erasure, destroying <MathFormula tex="\text{DEK}_u" /> in the KMS (and flushing short-lived key caches) renders every byte of user <MathFormula tex="u" />&apos;s historical PII across all backups mathematically unreadable!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-6-1-2-check',
          title: 'Crypto-Shredding Pitfalls & Retrieval Check',
          subtitle: 'Where naive crypto-shredding leaks PII in metadata and indexes',
          tag: 'Pitfall & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="pitfall" title="Three Ways Teams Break Crypto-Shredding">
                1. <strong>Plaintext Kafka partition keys / S3 paths</strong>: setting Kafka key = <code>alice@example.com</code> leaves email addresses unencrypted in segment headers! Use opaque pseudonymous UUIDs rotated/mapped via the shredded key. 2. <strong>Shared global DEK</strong>: encrypting 1M users under one key means you can never shred one user. 3. <strong>Secondary search indexes</strong>: Elasticsearch/pgvector indexes built over plaintext stay readable unless purged separately.
              </Callout>

              <CheckQuestion
                prompt="You implement crypto-shredding for a GDPR-regulated event pipeline: each user gets a dedicated AES-256-GCM DEK in KMS, payloads are encrypted, and you use user_email as the Kafka message partition key so events stay ordered. When Alice requests deletion and you destroy DEK_alice, what goes wrong?"
                options={[
                  { id: 'a', label: 'Plaintext user_email remains readable in Kafka message keys, consumer offsets, and partition metadata until segments expire' },
                  { id: 'b', label: 'AES-256-GCM allows decrypting payloads from the authentication tag alone' },
                  { id: 'c', label: 'Deleting DEK_alice corrupts other users’ messages in the same Kafka partition' },
                  { id: 'd', label: 'KMS automatically backs up DEK_alice into immutable WORM storage' },
                ]}
                correctId="a"
                explanation="Crypto-shredding only protects the encrypted payload. Using plaintext email as the Kafka partition key leaks PII directly in unencrypted message headers/keys. Always key streams by an opaque random subject_id whose mapping is also shredded or rotated."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                A practical scaling note on KMS: creating 500 million individual KMS CMKs in AWS/GCP hits API quotas and costs ~$1/key/month! In production, teams store a single HSM root KEK in KMS and maintain an encrypted, shardable <strong>Keyring Table</strong> (e.g., in DynamoDB/Spanner) holding wrapped per-user 256-bit DEKs, deleting the user&apos;s wrapped DEK row upon erasure.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'pets-architecture-selection',
      number: '6.1.3',
      title: 'PETs Architecture Selection: DP, MPC/PSI, FHE, TEEs & Clean Rooms',
      depth: 'internals',
      summary:
        'Choosing the right Privacy-Enhancing Technology by separating input privacy from output privacy, comparing trust assumptions, compute overheads, and clean-room limitations.',
      terms: ['Input vs Output Privacy', 'MPC', 'PSI', 'FHE', 'TEE (Confidential Compute)', 'Data Clean Room'],
      slides: [
        {
          id: 'ethics-6-1-3-matrix',
          title: 'Input Privacy vs. Output Privacy: The Architecture Matrix',
          subtitle: 'Why FHE, MPC, and TEEs solve a completely different problem than Differential Privacy',
          tag: 'Architecture',
          visual: <PetsArchitectureMatrixSvg />,
          notes: (
            <>
              <p>
                The single most common architectural mistake in privacy reviews is treating <strong>DP, MPC, FHE, and TEEs</strong> as interchangeable competitors. They sit on two orthogonal axes:
              </p>
              <ul>
                <li><strong>Input Privacy (MPC/PSI, FHE, TEEs):</strong> Hides raw input records <em>from the computing servers</em> while evaluating a function <MathFormula tex="f(x_1, \dots, x_n)" />.</li>
                <li><strong>Output Privacy (Differential Privacy):</strong> Hides individual contributions <em>from anyone who sees the output</em> <MathFormula tex="f(D)" />! If you compute an exact SQL <code>COUNT(*)</code> inside FHE or MPC and publish the exact result, an adversary can still run differencing or reconstruction attacks on the output!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'ethics-6-1-3-overhead',
          title: 'Compute Overhead & Trust Comparison Across PETs',
          subtitle: 'Quantitative cost differences from Confidential GPUs to FHE circuits',
          tag: 'Trade-Offs',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <MetricChart
                  title="Typical Compute Slowdown Relative to Plaintext Baseline (Log10 Scale)"
                  defaultScale="log"
                  items={[
                    { label: 'Data Clean Room (ACL + DP)', sublabel: 'Trusts cloud/room host', value: 1.05, displayValue: '1.05x', tone: 'ok' },
                    { label: 'TEE (TDX / H100 CC)', sublabel: 'Trusts silicon vendor', value: 1.12, displayValue: '1.12x', tone: 'teal' },
                    { label: 'PSI (ECDH / OT Join)', sublabel: '2-party intersection', value: 8, displayValue: '~8x', tone: 'accent' },
                    { label: 'MPC (3-Party Secret Share)', sublabel: 'Honest majority helpers', value: 45, displayValue: '~45x', tone: 'warn' },
                    { label: 'FHE (TFHE / CKKS Neural Net)', sublabel: '1-server crypto trust', value: 4000, displayValue: '~4,000x', tone: 'danger' },
                  ]}
                  footnote="FHE overhead is falling rapidly with GPU/ASIC accelerators, but remains 3+ orders of magnitude slower than TEEs for general ML."
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="When to Pick Each PET (Cross-Book Boundary)">
                  Use <strong>PSI</strong> for exact set overlaps (e.g., compromised password check, two-bank fraud); <strong>3-party MPC + DP</strong> for multi-org ad attribution (IPA); <strong>TEEs (TDX / H100 Confidential Compute)</strong> for low-latency LLM inference with cryptographic remote attestation; and <strong>FHE</strong> when only one untrusted cloud can hold ciphertexts with zero multi-party helpers. (See Cryptography for full ZK/MPC/FHE protocol math.)
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the <strong>Clean Room Trap</strong>: commercial Data Clean Rooms let two companies run SQL joins without directly downloading each other&apos;s CSVs. However, a naive clean room still processes plaintext keys inside the vendor&apos;s cloud infrastructure (single-party trust) and—unless it enforces Differential Privacy or minimum aggregation thresholds on outputs—can leak individuals via small cohort queries!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-6-1-3-check',
          title: 'TEE Side-Channels & PET Selection Check',
          subtitle: 'Verifying hardware trust boundaries and avoiding input/output privacy confusion',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="research" title="Confidential Compute Side-Channels & Attestation">
                Hardware TEEs (Intel TDX, AMD SEV-SNP, NVIDIA H100 CC) encrypt DRAM/PCIe pages against malicious cloud hypervisors, verified via signed <strong>remote attestation</strong> quotes. However, timing, memory-access patterns (without ORAM), and unpadded response token lengths can still leak prompt secrets—requiring constant-time batching and padding.
              </Callout>

              <CheckQuestion
                prompt="Two competing airlines want to compute how many loyalty members flew on BOTH airlines last quarter without revealing unmatched customers, and publish the final count publicly. A vendor pitches FHE alone (without DP). Why is that insufficient, and what is the lightest complete architecture?"
                options={[
                  { id: 'a', label: 'FHE leaks the final secret key to both airlines during decryption' },
                  { id: 'b', label: 'FHE hides inputs during compute, NOT outputs (an exact overlap count across tiny cohorts still leaks membership); use PSI-Cardinality + calibrated DP noise' },
                  { id: 'c', label: 'PSI cannot compute set intersection size without revealing every customer email' },
                  { id: 'd', label: 'Replace FHE with plaintext SQL inside a Data Clean Room and disable DP' },
                ]}
                correctId="b"
                explanation="FHE provides input privacy, not output privacy: publishing an exact intersection count (especially segmented by route/date) enables differencing attacks. PSI-Cardinality (two-party cryptographic intersection size) paired with DP noise protects both inputs during compute and individuals in the published count at orders of magnitude lower cost than FHE."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Always test any proposed PET architecture with two questions: (1) <em>&quot;Who could read raw inputs during computation if compromised?&quot;</em> (Input Privacy), and (2) <em>&quot;What can an attacker infer from the released result?&quot;</em> (Output Privacy).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
